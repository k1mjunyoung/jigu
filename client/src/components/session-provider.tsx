"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Member } from "@/types/member";

interface Session {
  member: Member | null;
  loading: boolean;
  refresh: () => Promise<void>;
}

const SessionContext = createContext<Session>({
  member: null,
  loading: true,
  refresh: async () => {},
});

export const useSession = () => useContext(SessionContext);

// 로그인 상태를 브라우저에서 읽는다. 서버 레이아웃에서 쿠키를 읽으면 모든 페이지의 캐시가 사라진다.
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/me");
      setMember(res.ok ? (await res.json()).member : null);
    } catch {
      setMember(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SessionContext.Provider value={{ member, loading, refresh }}>
      {children}
    </SessionContext.Provider>
  );
}
