"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppFrame } from "@/components/frame/app-frame";
import { AgencyList, MiniLaunches } from "@/components/frame/launch-lists";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { agencies, DEFAULT_FILTER, type Filter, filterLaunches, shortTime } from "@/lib/home-view";
import { koRocket } from "@/lib/korean-names";
import { pickNextLaunch } from "@/lib/launch-view";
import { useHistoryState } from "@/lib/use-history-state";
import { useNow } from "@/lib/use-now";
import { useStoredIds } from "@/lib/use-stored-ids";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";
import { FilterBar } from "./filter-bar";
import { LaunchPreview } from "./launch-preview";
import { LaunchTable } from "./launch-table";
import { SpaceCompanies } from "./space-companies";

type Tab = "upcoming" | "previous" | "agency" | "favorite";

// 발사를 열었다가 뒤로 와도 남아야 하는 것.
interface HomeState {
  tab: Tab;
  filter: Filter;
  selected: string | null;
}
const INITIAL: HomeState = { tab: "upcoming", filter: DEFAULT_FILTER, selected: null };

const TRIGGER = "flex-none px-3 text-sm";
// 숨긴 탭도 HTML에 남겨 검색 엔진이 두 목록의 링크를 모두 읽게 한다.
const PANEL = "data-[state=inactive]:hidden";
const PREVIEW_VISIBLE = "(min-width: 80rem)"; // Tailwind의 xl

export function HomeView({ upcoming, previous }: { upcoming: Launch[]; previous: Launch[] }) {
  const router = useRouter();
  const now = useNow();
  const [{ tab, filter, selected }, update] = useHistoryState("jiguHome", INITIAL);
  const favorites = useStoredIds("jigu-favorites");
  const recent = useStoredIds("jigu-recent", 8);

  const tables = {
    upcoming: filterLaunches(upcoming, filter, now),
    previous: filterLaunches(previous, { ...filter, period: "all" }, now),
  };
  const rows = tab === "upcoming" || tab === "previous" ? tables[tab] : null;
  const current = rows && (rows.find((l) => l.id === selected) ?? rows[0]);

  const all = [...upcoming, ...previous];
  const byIds = (ids: string[]) => ids.flatMap((id) => all.find((l) => l.id === id) ?? []);
  const companies = agencies(upcoming, previous);
  const live = all.filter((l) => l.webcastLive);
  const next = pickNextLaunch(upcoming, now);

  // 발사를 고르면 미리보기에 보여준다. 미리보기가 없는 폭에서는 골라도 보이는 것이 없으므로 상세 화면으로 간다.
  const select = (id: string, change: Partial<HomeState> = {}) => {
    if (!window.matchMedia(PREVIEW_VISIBLE).matches) {
      router.push(`/launch/${id}`);
      return;
    }
    update({ ...change, selected: id });
    recent.push(id);
  };

  // 표 밖에서 고른 경우에는 그 발사가 있는 탭을 열고 필터를 푼다.
  const open = (id: string) =>
    select(id, { tab: previous.some((l) => l.id === id) ? "previous" : "upcoming", filter: DEFAULT_FILTER });

  const favoriteList = { now, favorites: favorites.ids, onFavorite: favorites.toggle };
  const table = { ...favoriteList, selectedId: current?.id, onSelect: select };

  return (
    <AppFrame home upcoming={upcoming} previous={previous} now={now} favorites={favorites} recent={recent}>
      <main className="p-5">
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
          <span>
            <span className={cn("mr-2 inline-block size-2 rounded-full", live.length ? "bg-destructive" : "bg-muted-foreground/50")} />
            {live.length ? `중계 ${live.length}건` : "지금 중계 없음"}
          </span>
          {next && (
            <Link href={`/launch/${next.id}`} className="text-muted-foreground">
              다음 발사 {koRocket(next.rocketName)}, {shortTime(next, now)}
            </Link>
          )}
        </p>

        <SpaceCompanies upcoming={upcoming} previous={previous} now={now} onOpen={open} />

        <Tabs value={tab} onValueChange={(value) => update({ tab: value as Tab })} className="mt-4">
          <TabsList variant="line" className="justify-start">
            <TabsTrigger value="upcoming" className={TRIGGER}>예정 발사</TabsTrigger>
            <TabsTrigger value="previous" className={TRIGGER}>지난 발사</TabsTrigger>
            <TabsTrigger value="agency" className={TRIGGER}>로켓 기업</TabsTrigger>
            {/* 관심 숨김. 넓은 화면에는 오른쪽에 관심 패널이 있다.
            <TabsTrigger value="favorite" className={cn(TRIGGER, "lg:hidden")}>관심</TabsTrigger> */}
          </TabsList>
          <div className="mt-2 text-sm">
            {rows && <FilterBar filter={filter} onChange={(next) => update({ filter: next })} showPeriod={tab === "upcoming"} />}
            <div className="mt-3 flex gap-4">
              <div className="min-w-0 flex-1">
                <TabsContent value="upcoming" forceMount className={PANEL}>
                  <LaunchTable {...table} launches={tables.upcoming} emptyText="조건에 맞는 발사가 없습니다. 필터를 풀어 보세요." />
                </TabsContent>
                <TabsContent value="previous" forceMount className={PANEL}>
                  <LaunchTable {...table} timeLabel="지난 시간" launches={tables.previous} emptyText="조건에 맞는 발사가 없습니다. 필터를 풀어 보세요." />
                </TabsContent>
                <TabsContent value="agency" className="max-w-xl">
                  <AgencyList agencies={companies} />
                </TabsContent>
                {/* 관심 숨김
                <TabsContent value="favorite" className="max-w-xl">
                  <MiniLaunches {...favoriteList} launches={byIds(favorites.ids)} emptyText="하트를 누르면 여기에 모입니다. 이 브라우저에만 저장됩니다." />
                </TabsContent> */}
              </div>
              {current && (
                <aside className="sticky top-20 hidden w-80 shrink-0 self-start border-l pl-4 xl:block">
                  <LaunchPreview key={current.id} launch={current} now={now} />
                </aside>
              )}
            </div>
          </div>
        </Tabs>
      </main>
    </AppFrame>
  );
}
