// 소개와 개인정보처리방침처럼 읽는 페이지의 틀. 상세 페이지처럼 제목과 밑줄로 나눈다.
import Link from "next/link";
import type { ReactNode } from "react";

export function InfoPage({ title, lead, children }: { title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <div className="mt-2 flex flex-col gap-8 text-sm leading-relaxed">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-black">{title}</h1>
        <div className="flex flex-col gap-1 text-muted-foreground">{lead}</div>
      </header>
      {children}
    </div>
  );
}

export interface InfoRow {
  label: string;
  body: ReactNode;
}

export function InfoRows({ rows }: { rows: InfoRow[] }) {
  return (
    <dl>
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 border-b py-3">
          <dt className="break-keep text-muted-foreground">{row.label}</dt>
          <dd className="break-words break-keep">{row.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function InfoText({ children }: { children: ReactNode }) {
  return <p className="break-keep pt-3 text-muted-foreground">{children}</p>;
}

const LINK = "underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring";

// 사이트 안의 페이지는 Link로, 바깥 사이트는 새 탭으로, 그 밖(mailto, webcal, 파일)은 그대로 연다.
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/") && !href.includes(".")) {
    return (
      <Link href={href} className={LINK}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={LINK}>
      {children}
    </a>
  );
}
