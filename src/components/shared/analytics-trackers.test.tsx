import { StrictMode } from "react";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api/analytics", () => ({
  trackVisit: vi.fn(),
  trackProjectView: vi.fn(),
  trackResumeDownload: vi.fn(),
}));

import {
  trackProjectView,
  trackResumeDownload,
  trackVisit,
} from "@/lib/api/analytics";
import {
  ProjectViewTracker,
  ResumeLink,
  VisitTracker,
} from "./analytics-trackers";

describe("analytics trackers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.sessionStorage.clear();
    vi.mocked(trackVisit).mockResolvedValue({});
    vi.mocked(trackProjectView).mockResolvedValue({});
    vi.mocked(trackResumeDownload).mockResolvedValue({});
  });

  it("tracks a visit once even under StrictMode and remounts", async () => {
    const { unmount } = render(
      <StrictMode>
        <VisitTracker />
      </StrictMode>,
    );

    await waitFor(() => expect(trackVisit).toHaveBeenCalledTimes(1));
    expect(window.sessionStorage.getItem("jubail_visit_tracked")).toBe("1");

    unmount();
    render(
      <StrictMode>
        <VisitTracker />
      </StrictMode>,
    );
    await waitFor(() => expect(trackVisit).toHaveBeenCalledTimes(1));
  });

  it("retries a failed project view only after success", async () => {
    vi.mocked(trackProjectView)
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue({});

    render(<ProjectViewTracker projectId="retry-project" />);

    await waitFor(() => expect(trackProjectView).toHaveBeenCalledTimes(1));
    expect(
      window.sessionStorage.getItem("jubail_project_view_retry-project"),
    ).toBeNull();

    vi.mocked(trackProjectView).mockResolvedValue({});
    fireEvent(window, new Event("focus"));

    await waitFor(() => expect(trackProjectView).toHaveBeenCalledTimes(2));
    expect(
      window.sessionStorage.getItem("jubail_project_view_retry-project"),
    ).toBe("1");

    fireEvent(window, new Event("focus"));
    await waitFor(() => expect(trackProjectView).toHaveBeenCalledTimes(2));
  });

  it("tracks a resume download once per tab session", async () => {
    render(
      <ResumeLink href="https://res.cloudinary.com/raw/upload/resume.pdf" download>
        Download
      </ResumeLink>,
    );

    const link = await waitFor(() =>
      document.querySelector("a"),
    ) as HTMLAnchorElement;

    expect(link.href).toContain("fl_attachment");
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);
    await waitFor(() => expect(trackResumeDownload).toHaveBeenCalledTimes(1));

    fireEvent.click(link);
    await waitFor(() => expect(trackResumeDownload).toHaveBeenCalledTimes(1));
  });
});
