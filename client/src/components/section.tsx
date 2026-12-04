import type { ReactNode } from "react";

// 상자 없이 제목과 밑줄로 나눈다. 홈의 목록과 같은 모양이다.
export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-4">
      <h2 className="border-b pb-2 text-base font-bold">{title}</h2>
      {children}
    </section>
  );
}
