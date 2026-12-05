"use client";

import { useEffect, useState } from "react";

// 서버가 만든 HTML은 캐시되므로 현재 시각은 브라우저에서만 읽는다.
export function useNow(intervalMs = 1000): number | null {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const id = setInterval(update, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
