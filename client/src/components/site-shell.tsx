import Link from "next/link";
import type { ReactNode } from "react";
import { AuthNav } from "./auth-nav";
import { Logo } from "./logo";
import { SiteFooter } from "./site-footer";

// 홈을 뺀 화면의 틀. 홈은 폭 전체를 쓰고 자기 머리글을 가진다.
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[768px] px-4 min-h-screen mx-auto bg-background">
      <header className="flex items-center justify-between">
        <h1 className="my-6 flex items-center">
          <Link href="/">
            <Logo className="h-9 w-auto" />
          </Link>
        </h1>
        <AuthNav />
      </header>
      <main>{children}</main>
      <SiteFooter className="py-24" />
    </div>
  );
}
