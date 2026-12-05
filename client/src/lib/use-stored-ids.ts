"use client";

import { useCallback, useEffect, useState } from "react";

// 저장소의 값은 사용자가 바꿀 수 있고 깨져 있을 수도 있다.
export function readIds(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

// 다른 탭도 같은 저장소를 쓴다. 화면이 기억하는 목록이 아니라 저장소의 지금 값에 변경을 더한다.
export function updateIds(key: string, change: (prev: string[]) => string[], limit = Infinity): string[] {
  const next = change(readIds(key)).slice(0, limit);
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // 저장 공간이 가득 찼거나 저장을 막은 브라우저. 기록이 안 남아도 화면은 떠야 한다.
  }
  return next;
}

// 관심 발사와 최근 본 발사의 id. 이 브라우저에만 남고 서버로 보내지 않는다.
export type StoredIds = ReturnType<typeof useStoredIds>;

export function useStoredIds(key: string, limit = Infinity) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setIds(readIds(key));
    sync();
    // storage 이벤트는 다른 탭이 저장소를 바꿨을 때 온다.
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key]);

  const save = useCallback(
    (change: (prev: string[]) => string[]) => setIds(updateIds(key, change, limit)),
    [key, limit],
  );
  // 화면을 연 것을 effect에서 기록하므로 렌더마다 같은 함수여야 한다.
  const push = useCallback((id: string) => save((prev) => [id, ...prev.filter((x) => x !== id)]), [save]);

  return {
    ids,
    toggle: (id: string) => save((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev])),
    push,
  };
}
