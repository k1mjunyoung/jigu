import type { ReactNode } from "react";

// 보여줄 내용이 없거나 실패했을 때, 무슨 일인지와 다음에 할 일을 알려준다.
export function Notice({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 py-20 text-center">
      <h2 className="text-lg font-bold break-words">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
