import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { agencies } from "@/lib/home-view";
import type { StoredIds } from "@/lib/use-stored-ids";
import type { Launch } from "@/types/launch";
import { SidePanel } from "./side-panel";
import { Ticker } from "./ticker";
import { TopNav } from "./top-nav";

// 홈과 발사 상세의 틀. 폭 전체를 쓰고, 오른쪽에 옆 패널, 아래에 가까운 발사 띠를 둔다.
// 관심과 최근 본 발사는 화면의 본문도 쓰므로 화면이 만들어 넘긴다.
export function AppFrame({ home = false, upcoming, previous, now, favorites, recent, children }: {
  home?: boolean;
  upcoming: Launch[];
  previous: Launch[];
  now: number | null;
  favorites: StoredIds;
  recent: StoredIds;
  children: ReactNode;
}) {
  const all = [...upcoming, ...previous];
  const byIds = (ids: string[]) => ids.flatMap((id) => all.find((l) => l.id === id) ?? []);

  return (
    <div className="flex min-h-screen pb-11">
      <div className="min-w-0 flex-1">
        <TopNav home={home} />
        {children}
        <SiteFooter className="px-5 pt-2 pb-8" />
      </div>
      <SidePanel upcoming={upcoming} favorite={byIds(favorites.ids)} recent={byIds(recent.ids)}
        live={all.filter((l) => l.webcastLive)} agencies={agencies(upcoming, previous)}
        now={now} favorites={favorites.ids} onFavorite={favorites.toggle} />
      <Ticker upcoming={upcoming} now={now} />
    </div>
  );
}
