"use client";

import { useState } from "react";
import type { ImageAttempt } from "./launch-image";

// 순서대로 사진을 시도하고, 다 실패하면 이미지가 없는 것으로 본다.
export function useLaunchImage(attempts: ImageAttempt[]) {
  const key = attempts[0]?.src;
  const [failure, setFailure] = useState({ key, count: 0 });
  const count = failure.key === key ? failure.count : 0;
  const attempt = attempts[count];
  if (!attempt) return null;

  return { ...attempt, onError: () => setFailure({ key, count: count + 1 }) };
}
