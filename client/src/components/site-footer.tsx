import Link from "next/link";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("flex flex-wrap gap-4 text-sm text-muted-foreground", className)}>
      <span>©2026 JIGU.DEV</span>
      <Link href="/about">소개</Link>
      <Link href="/privacy-policy">개인정보처리방침</Link>
    </footer>
  );
}
