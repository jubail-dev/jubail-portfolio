import type { MessageListResponse } from "@/lib/types";
import { apiRequest, type QueryValue } from "./client";

export interface MessageQuery {
  isRead?: boolean;
  search?: string;
  sort?: "newest" | "oldest";
  page?: number;
  limit?: number;
}

export function getMessages(
  token: string,
  query: MessageQuery = {},
): Promise<MessageListResponse> {
  const normalized: Record<string, QueryValue> = {
    isRead: query.isRead,
    search: query.search,
    sort: query.sort,
    page: query.page,
    limit: query.limit,
  };

  return apiRequest<MessageListResponse>("/api/admin/messages", {
    token,
    query: normalized,
  });
}

export function setMessageReadStatus(
  id: string,
  isRead: boolean,
  token: string,
): Promise<unknown> {
  return apiRequest(
    `/api/admin/messages/${encodeURIComponent(id)}/read`,
    { method: "PATCH", body: { isRead }, token },
  );
}

export function deleteMessage(id: string, token: string): Promise<null> {
  return apiRequest<null>(`/api/admin/messages/${encodeURIComponent(id)}`, {
    method: "DELETE",
    token,
  });
}
