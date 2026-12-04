"use server";

import { API_URL } from "@/lib/api";
import {
  UNREACHABLE,
  callAsMember,
  endSession,
  failure,
  startSession,
} from "@/lib/session";
import type { ActionResult } from "@/types/member";

async function authenticate(path: string, body: object): Promise<ActionResult> {
  try {
    // 남아 있는 만료 토큰을 보내면 서버가 거절하므로 토큰 없이 호출한다.
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!res.ok) return failure(res);
    const { token, expiresAt } = await res.json();
    await startSession(token, expiresAt);
    return { ok: true };
  } catch (error) {
    console.warn(error);
    return UNREACHABLE;
  }
}

const field = (form: FormData, name: string) => String(form.get(name) ?? "");

export async function login(form: FormData) {
  return authenticate("/api/auth/login", {
    email: field(form, "email"),
    password: field(form, "password"),
  });
}

export async function signup(form: FormData) {
  return authenticate("/api/auth/signup", {
    email: field(form, "email"),
    password: field(form, "password"),
    nickname: field(form, "nickname"),
  });
}

export async function logout() {
  try {
    await callAsMember("/api/auth/logout", { method: "POST" });
  } catch (error) {
    console.warn(error);
  }
  await endSession();
}
