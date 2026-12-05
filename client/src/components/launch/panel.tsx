import type { ReactNode } from "react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// 상세 화면의 칸. 상자를 두르지 않고 아래 선으로 나눈다.
export function Panel({ id, title, extra, className, contentClassName, children }: {
  id?: string;
  title?: string;
  extra?: ReactNode;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <Card id={id} className={cn("min-w-0 scroll-mt-16 gap-2 border-b bg-transparent py-3 text-sm ring-0", className)}>
      {title && (
        <CardHeader className="px-5">
          <CardTitle><h2 className="font-bold">{title}</h2></CardTitle>
          {extra && <CardAction className="text-xs text-muted-foreground">{extra}</CardAction>}
        </CardHeader>
      )}
      <CardContent className={cn("px-5", contentClassName)}>{children}</CardContent>
    </Card>
  );
}
