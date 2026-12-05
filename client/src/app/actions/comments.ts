"use server";

import { UNREACHABLE, callAsMember, endSession, failure } from "@/lib/session";
import type { ActionResult } from "@/types/member";

async function mutate(path: string, init: RequestInit): Promise<ActionResult> {
  try {
    const res = await callAsMember(path, init);
    // 댓글 변경은 로그인이 필요하므로 401은 세션이 끝났다는 뜻이다.
    if (res.status === 401) {
      await endSession();
      return { ok: false, error: "로그인이 만료됐습니다. 다시 로그인해 주세요." };
    }
    return res.ok ? { ok: true } : failure(res);
  } catch (error) {
    console.warn(error);
    return UNREACHABLE;
  }
}

export async function addComment(launchId: string, content: string) {
  return mutate(`/api/launches/${encodeURIComponent(launchId)}/comments`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export async function deleteComment(id: number) {
  return mutate(`/api/comments/${Number(id)}`, { method: "DELETE" });
}
