"use client";

import { useState } from "react";
import { BroadcastIcon, BuildingsIcon, ClockCounterClockwiseIcon, HeartIcon, RocketLaunchIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import type { Agency } from "@/lib/home-view";
import { hasCalendarDate } from "@/lib/format-time";
import type { Launch } from "@/types/launch";
import { AgencyList, MiniLaunches } from "./launch-lists";

const PANELS = [
  // 관심 숨김: 계정과 연동할 때 favorite 줄을 되살리고 soon 줄을 지운다.
  // { key: "favorite", label: "관심", Icon: HeartIcon },
  { key: "soon", label: "곧 발사", Icon: RocketLaunchIcon },
  { key: "recent", label: "최근 본", Icon: ClockCounterClockwiseIcon },
  { key: "live", label: "중계", Icon: BroadcastIcon },
  { key: "agency", label: "기업", Icon: BuildingsIcon },
] as const;

type PanelKey = (typeof PANELS)[number]["key"];

// 넓은 화면의 오른쪽 패널과 그것을 바꾸는 세로 막대.
export function SidePanel({ upcoming, favorite, recent, live, agencies, now, favorites, onFavorite }: {
  upcoming: Launch[];
  favorite: Launch[];
  recent: Launch[];
  live: Launch[];
  agencies: Agency[];
  now: number | null;
  favorites: string[];
  onFavorite: (id: string) => void;
}) {
  const [open, setOpen] = useState<PanelKey>("soon");
  const list = { now, favorites, onFavorite };
  // 관심 숨김: 되살리면 조건에 && !favorites.includes(l.id)를 더하고, 처음 여는 칸도 "favorite"로 돌린다.
  const soon = upcoming.filter((l) => hasCalendarDate(l.netPrecision)).slice(0, 7);
  const content: Record<PanelKey, React.ReactNode> = {
    // 관심 숨김
    // favorite: (
    //   <>
    //     <MiniLaunches {...list} launches={favorite} emptyText="하트를 누르면 여기에 모입니다. 이 브라우저에만 저장됩니다." />
    //     <h3 className="mt-6 text-sm font-semibold">곧 발사</h3>
    //     <MiniLaunches {...list} launches={soon} emptyText="예정된 발사가 없습니다." />
    //   </>
    // ),
    soon: <MiniLaunches {...list} launches={soon} emptyText="예정된 발사가 없습니다." />,
    recent: <MiniLaunches {...list} launches={recent} emptyText="발사를 열어 보면 여기에 남습니다." />,
    live: <MiniLaunches {...list} launches={live} emptyText="지금 중계 중인 발사가 없습니다." />,
    agency: <AgencyList agencies={agencies} />,
  };
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-[300px] shrink-0 overflow-y-auto border-l px-5 pt-5 pb-16 lg:block">
        <h2 className="text-base font-bold">{PANELS.find((panel) => panel.key === open)!.label}</h2>
        {content[open]}
      </aside>
      <nav aria-label="옆 패널" className="sticky top-0 hidden h-screen w-16 shrink-0 flex-col items-center gap-3 border-l pt-4 lg:flex">
        {PANELS.map(({ key, label, Icon }) => (
          <Button key={key} variant={open === key ? "secondary" : "ghost"} aria-pressed={open === key}
            className="h-auto w-12 flex-col gap-1 py-2 text-[11px]" onClick={() => setOpen(key)}>
            <Icon weight="fill" className="size-5" />{label}
          </Button>
        ))}
      </nav>
    </>
  );
}
