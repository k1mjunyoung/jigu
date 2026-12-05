import Link from "next/link";
import { Suspense } from "react";
import { AuthNav } from "@/components/auth-nav";
import { Logo } from "@/components/logo";
import Searchbar from "@/components/searchbar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
  ["홈", "/"],
  ["발사 검색", "/search"],
  ["소개", "/about"],
] as const;

// 홈에서는 로고가 화면의 제목이다. 다른 화면은 제목을 본문에 둔다.
export function TopNav({ home }: { home: boolean }) {
  const Brand = home ? "h1" : "div";
  return (
    <header className="sticky top-0 z-30 flex min-h-16 flex-wrap items-center gap-x-6 border-b bg-background px-5">
      <Brand className="flex h-16 items-center">
        <Link href="/"><Logo className="h-7 w-auto" /></Link>
      </Brand>
      <nav className="hidden items-center gap-1 md:flex">
        {LINKS.map(([label, href]) => (
          <Button key={href} asChild variant="ghost" className={cn("text-sm", !(home && href === "/") && "text-muted-foreground")}>
            <Link href={href} aria-current={home && href === "/" ? "page" : undefined}>{label}</Link>
          </Button>
        ))}
      </nav>
      <div className="order-last w-full pb-3 sm:order-none sm:ml-auto sm:w-72 sm:pb-0">
        <Suspense fallback={null}><Searchbar /></Suspense>
      </div>
      <div className="ml-auto sm:ml-0"><AuthNav /></div>
    </header>
  );
}
