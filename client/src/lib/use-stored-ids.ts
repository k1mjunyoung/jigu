"use client";

import { useCallback, useEffect, useState } from "react";

// 저장소의 값은 사용자가 바꿀 수 있고 깨져 있을 수도 있다.
function read(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

// 관심 발사와 최근 본 발사의 id. 이 브라우저에만 남고 서버로 보내지 않는다.
export type StoredIds = ReturnType<typeof useStoredIds>;

export function useStoredIds(key: string, limit = Infinity) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(read(key));
  }, [key]);

  const save = useCallback(
    (next: (prev: string[]) => string[]) =>
      setIds((prev) => {
        const value = next(prev).slice(0, limit);
        localStorage.setItem(key, JSON.stringify(value));
        return value;
      }),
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
