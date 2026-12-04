"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/actions/auth";
import { useSession } from "./session-provider";
import { Button } from "./ui/button";

export function AuthNav() {
  const { member, loading, refresh } = useSession();
  const pathname = usePathname();

  if (loading) return null;

  if (!member) {
    return (
      <Button asChild variant="ghost" size="sm">
        <Link href={`/login?next=${encodeURIComponent(pathname)}`}>로그인</Link>
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span>{member.nickname}</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={async () => {
          await logout();
          await refresh();
        }}
      >
        로그아웃
      </Button>
    </div>
  );
}
