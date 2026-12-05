import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("flex flex-wrap gap-4 text-sm text-muted-foreground", className)}>
      <span>©2026 JIGU.DEV</span>
      <Link href="/about">소개</Link>
      <Link href="/privacy-policy">개인정보처리방침</Link>
      {/* 가입하지 않아도 의견을 보낼 수 있게 한다. */}
      <a href={siteConfig.feedbackUrl}>의견 보내기</a>
    </footer>
  );
}
