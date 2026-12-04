"use client";

import { useState } from "react";
import { isOptimizable } from "./image-hosts";

// 줄인 이미지를 먼저 시도한다. 실패하면 originalOnFailure일 때만 원본을 받고, 아니면 이미지가 없는 것으로 본다.
// 원본은 10MB가 넘기도 해서 작은 칸에는 받지 않는다.
// 허용 목록 밖의 주소는 next/image가 거부하므로 처음부터 원본을 쓴다.
export function useLaunchImage(url: string | null, { originalOnFailure }: { originalOnFailure: boolean }) {
  const [failure, setFailure] = useState({ url, count: 0 });
  if (!url) return null;

  const optimizable = isOptimizable(url);
  const failures = failure.url === url ? failure.count : 0;
  const attempt = failures + (optimizable ? 0 : 1);
  if (attempt >= 2 || (attempt === 1 && optimizable && !originalOnFailure)) return null;

  return {
    src: url,
    unoptimized: attempt === 1,
    onError: () => setFailure({ url, count: failures + 1 }),
  };
}
