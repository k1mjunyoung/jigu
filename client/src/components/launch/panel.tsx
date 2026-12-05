import type { ReactNode } from "react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// 상세 화면의 둥근 칸.
export function Panel({ id, title, extra, className, contentClassName, children }: {
  id?: string;
  title?: string;
  extra?: ReactNode;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <Card id={id} size="sm" className={cn("min-w-0 scroll-mt-20 gap-2 rounded-2xl bg-card/40 text-sm", className)}>
      {title && (
        <CardHeader>
          <CardTitle><h2 className="font-bold">{title}</h2></CardTitle>
          {extra && <CardAction className="text-xs text-muted-foreground">{extra}</CardAction>}
        </CardHeader>
      )}
      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  );
}
