"use client";

import { useEffect, useState } from "react";

export function CountdownTimer({ net }: { net: string }) {
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date(net).getTime();
    const update = () => setCountdown(target - Date.now());
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [net]);

  if (countdown === null) return null;

  const abs = Math.abs(countdown);
  const s = Math.floor(abs / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const hms = `${String(h).padStart(
    2,
    "0",
  )}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  const label =
    countdown >= 0
      ? d > 0
        ? `D-${d}`
        : `T-${hms}`
      : d > 0
        ? `D+${d}`
        : `T+${hms}`;

  return (
    <div className="text-center py-4">
      <p className="text-xs text-muted-foreground mb-1">
        {countdown >= 0 ? "발사까지" : "발사 후"}
      </p>
      <p
        className="text-4xl font-black tabular-nums
  tracking-widest"
      >
        {label}
      </p>
    </div>
  );
}
