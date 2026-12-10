import { beforeEach, describe, expect, it, vi } from "vitest";

class FakeBroadcastChannel {
  static instances: FakeBroadcastChannel[] = [];
  readonly listeners = new Set<(event: { data: unknown }) => void>();
  readonly messages: unknown[] = [];

  constructor(public readonly name: string) {
    FakeBroadcastChannel.instances.push(this);
  }

  postMessage(data: unknown) {
    this.messages.push(data);

    for (const channel of FakeBroadcastChannel.instances) {
      if (channel !== this) {
        for (const listener of channel.listeners) {
          listener({ data });
        }
      }
    }
  }

  addEventListener(_type: string, listener: (event: { data: unknown }) => void) {
    this.listeners.add(listener);
  }

  removeEventListener(
    _type: string,
    listener: (event: { data: unknown }) => void,
  ) {
    this.listeners.delete(listener);
  }
}

function mockSession(authenticated: boolean) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        success: true,
        message: "ok",
        data: {
          authenticated,
          expiresAt: authenticated ? Math.floor(Date.now() / 1000) + 3600 : null,
        },
      }),
    }),
  );
}

describe("browser auth state", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
    window.localStorage.clear();
    window.sessionStorage.clear();
    FakeBroadcastChannel.instances = [];
    vi.stubGlobal("BroadcastChannel", FakeBroadcastChannel);
    mockSession(false);
  });

  it("never stores a JWT in browser storage or broadcasts one", async () => {
    const auth = await import("./auth");
    const unsubscribe = auth.subscribeToAuth(() => undefined);

    auth.markAuthenticated(Math.floor(Date.now() / 1000) + 3600);

    expect(window.sessionStorage.getItem("jubail_admin_token")).toBeNull();
    expect(window.localStorage.getItem("jubail_admin_token")).toBeNull();
    expect(auth.getValidToken()).toBe("cookie-session");
    expect(auth.getValidToken()).not.toContain(".");

    const epoch = window.localStorage.getItem("jubail_admin_auth_epoch");
    expect(epoch).toBeTruthy();

    const published = FakeBroadcastChannel.instances[0]?.messages ?? [];
    expect(published).toHaveLength(1);
    expect(JSON.stringify(published)).not.toContain("jwt");
    expect(JSON.stringify(published)).not.toContain("token");

    unsubscribe();
  });

  it("validates the HttpOnly cookie through the BFF session endpoint", async () => {
    mockSession(true);
    const auth = await import("./auth");

    await auth.refreshSession();

    expect(fetch).toHaveBeenCalledWith(
      "/api/auth/session",
      expect.objectContaining({ cache: "no-store", credentials: "same-origin" }),
    );
    expect(auth.getAuthSnapshot().status).toBe("authenticated");
  });

  it("revalidates other tabs when an auth-change signal arrives", async () => {
    const auth = await import("./auth");
    const unsubscribe = auth.subscribeToAuth(() => undefined);

    await vi.waitFor(() =>
      expect(auth.getAuthSnapshot().status).toBe("anonymous"),
    );

    const channel = FakeBroadcastChannel.instances[0];
    expect(channel).toBeDefined();

    for (const listener of channel!.listeners) {
      listener({ data: { type: "jubail-auth-change", epoch: "tab-b" } });
    }

    await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));

    // A revoked session in one tab marks every tab unauthenticated locally.
    auth.notifyAuthRevoked();
    expect(auth.getAuthSnapshot().status).toBe("anonymous");
    expect(window.localStorage.getItem("jubail_admin_auth_epoch")).toBeTruthy();

    unsubscribe();
  });

  it("keeps the last state when the BFF cannot reach the backend", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 503, json: async () => ({}) }),
    );
    const auth = await import("./auth");

    auth.markAuthenticated(Math.floor(Date.now() / 1000) + 3600);
    await auth.refreshSession();

    expect(auth.getAuthSnapshot().status).toBe("authenticated");
  });
});
