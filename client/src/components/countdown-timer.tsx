"use client";

import { formatCountdown, formatRelative, toPrecision } from "@/lib/format-time";
import { useNow } from "@/lib/use-now";

export function CountdownTimer({
  net,
  precision,
}: {
  net: string;
  precision?: string | null;
}) {
  const now = useNow();
  if (now === null) return null;

  const relative = formatRelative(net, precision, now);
  if (relative === null) return null;

  const diff = new Date(net).getTime() - now;
  // 분 단위까지 확정된 발사만 초 단위 카운트다운을 보여준다.
  const exact = toPrecision(precision) === "time";

  return (
    <div className="text-center py-4">
      <p className="text-xs text-muted-foreground mb-1">
        {diff >= 0 ? "발사까지" : "발사 후"}
      </p>
      <p className="font-mono text-3xl font-black tabular-nums sm:text-4xl">
        {exact ? formatCountdown(diff) : relative}
      </p>
      {exact && <p className="text-sm text-muted-foreground mt-1">{relative}</p>}
    </div>
  );
}
