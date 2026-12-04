"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { login, signup } from "@/app/actions/auth";
import { useSession } from "./session-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function AuthForm({
  mode,
  next,
}: {
  mode: "login" | "signup";
  next: string;
}) {
  const router = useRouter();
  const { refresh } = useSession();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const isSignup = mode === "signup";
  const title = isSignup ? "회원가입" : "로그인";

  // form의 action을 쓰면 실패해도 입력이 지워지므로 직접 보낸다.
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    startTransition(async () => {
      const result = await (isSignup ? signup(form) : login(form));
      if (!result.ok) {
        setError(result.error);
        return;
      }
      await refresh();
      router.push(next);
    });
  }

  return (
    <form onSubmit={submit} className="mx-auto flex w-full max-w-sm flex-col gap-4 py-8">
      <h1 className="text-3xl font-black">{title}</h1>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">이메일</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      {isSignup && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="nickname">닉네임 (한글, 영문, 숫자, _ 2~20자)</Label>
          <Input
            id="nickname"
            name="nickname"
            autoComplete="nickname"
            minLength={2}
            maxLength={20}
            required
          />
        </div>
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">
          {isSignup ? "비밀번호 (8자 이상)" : "비밀번호"}
        </Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          minLength={isSignup ? 8 : undefined}
          required
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "처리 중…" : title}
      </Button>
      {isSignup && (
        <p className="text-xs text-muted-foreground">
          가입하면 이메일과 닉네임을 저장합니다.{" "}
          <Link href="/privacy-policy" className="underline underline-offset-4">
            개인정보처리방침
          </Link>
        </p>
      )}
      <Link
        href={`${isSignup ? "/login" : "/signup"}?next=${encodeURIComponent(next)}`}
        className="text-sm text-muted-foreground underline underline-offset-4"
      >
        {isSignup ? "이미 계정이 있습니다" : "계정 만들기"}
      </Link>
    </form>
  );
}
