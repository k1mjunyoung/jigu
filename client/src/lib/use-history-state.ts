"use client";

import { useEffect, useLayoutEffect, useState } from "react";

// 화면의 상태를 방문 기록의 지금 칸에도 적어 둔다. 뒤로 오거나 새로고침하면 되찾고,
// 링크로 새로 오면 처음 상태다. initial은 렌더마다 같은 객체여야 한다.
export function useHistoryState<T extends object>(key: string, initial: T) {
  const [state, setState] = useState(initial);

  // 서버 렌더에는 방문 기록이 없다. 화면을 그리기 전에 되찾는다.
  useLayoutEffect(() => {
    const saved = window.history.state?.[key] as T | undefined;
    if (saved) setState(saved);
  }, [key]);

  // 로그아웃 같은 서버 액션 뒤에는 Next.js가 이 칸을 다시 쓰며 우리 값을 지운다.
  // 그래서 상태가 바뀔 때만이 아니라 렌더마다 맞춘다.
  useEffect(() => {
    if (state === initial) return; // 아직 바꾼 것이 없다
    if (JSON.stringify(window.history.state?.[key]) === JSON.stringify(state)) return;
    // Next.js가 같은 칸에 적어 둔 값은 남긴다.
    window.history.replaceState({ ...window.history.state, [key]: state }, "");
  });

  const update = (change: Partial<T>) => setState((prev) => ({ ...prev, ...change }));
  return [state, update] as const;
}
