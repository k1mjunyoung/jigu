// 서버에서만 쓴다. 로그인 토큰은 httpOnly 쿠키에 두고 브라우저의 스크립트에 노출하지 않는다.
import { cookies } from "next/headers";
import { API_URL } from "@/lib/api";
import type { ActionResult, Member } from "@/types/member";

const COOKIE = "jigu_session";

// 같은 요청에서 지운 쿠키는 빈 값으로 남으므로 존재 여부가 아니라 값을 본다.
const readToken = async () => (await cookies()).get(COOKIE)?.value;

export async function startSession(token: string, expiresAt: string) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

// 로그인 쿠키가 있으면 Authorization 헤더를 붙여 서버를 호출한다.
export async function callAsMember(path: string, init: RequestInit = {}) {
  const token = await readToken();
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body) headers.set("Content-Type", "application/json");
  return fetch(`${API_URL}${path}`, { ...init, headers, cache: "no-store" });
}

export async function getMember(): Promise<Member | null> {
  if (!(await readToken())) return null;
  const res = await callAsMember("/api/auth/me");
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`member request failed: ${res.status}`);
  return (await res.json()) as Member;
}

// 서버의 오류 응답(problem detail)을 화면에 보여줄 결과로 바꾼다.
export async function failure(res: Response): Promise<ActionResult> {
  const body = (await res.json().catch(() => null)) as { detail?: string } | null;
  return { ok: false, error: body?.detail ?? `요청에 실패했습니다. (${res.status})` };
}

export const UNREACHABLE: ActionResult = {
  ok: false,
  error: "서버에 연결할 수 없습니다. 잠시 뒤 다시 시도해 주세요.",
};
