import { Suspense } from "react";
import { LaunchList } from "@/components/launch-list";
import { NextLaunch } from "@/components/next-launch";
import Searchbar from "@/components/searchbar";
import { SiteShell } from "@/components/site-shell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { siteConfig } from "@/config/site";
import { getPreviousLaunches, getUpcomingLaunches } from "@/lib/api";

const TAB = "flex-none px-4 text-sm";
// 숨긴 탭도 HTML에 남겨 검색 엔진이 두 목록의 링크를 모두 읽게 한다.
const PANEL = "data-[state=inactive]:hidden";

export default async function Home() {
  const [upcomingLaunches, previousLaunches] = await Promise.all([
    getUpcomingLaunches(25),
    getPreviousLaunches(12),
  ]);

  return (
    <SiteShell>
    <Suspense fallback={null}>
      <Searchbar />
    </Suspense>
    <div className="mt-4 flex flex-col gap-6">
      <NextLaunch launches={upcomingLaunches} />
      <Tabs defaultValue="upcoming">
        <TabsList variant="line" className="w-full justify-start border-b pb-1">
          <TabsTrigger value="upcoming" className={TAB}>예정</TabsTrigger>
          <TabsTrigger value="previous" className={TAB}>지난 발사</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" forceMount className={PANEL}>
          {/* <p className="mt-2 flex justify-end gap-3 text-xs text-muted-foreground">
            <a
              href={siteConfig.calendarSubscribeUrl}
              className="text-muted-foreground underline underline-offset-4"
            >
              캘린더 구독
            </a>
            <a href="/calendar.ics" className="text-muted-foreground underline underline-offset-4">
              ICS 내려받기
            </a>
          </p> */}
          <LaunchList launches={upcomingLaunches} emptyText="예정된 발사가 없습니다." />
        </TabsContent>
        <TabsContent value="previous" forceMount className={PANEL}>
          <LaunchList launches={previousLaunches} emptyText="지난 발사 기록이 없습니다." />
        </TabsContent>
      </Tabs>
    </div>
    </SiteShell>
  );
}
