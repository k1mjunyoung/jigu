"use client";

import { useEffect } from "react";
import { Comments } from "@/components/comments";
import { CompanyQuote } from "@/components/company-quote";
import { ExpandableText } from "@/components/expandable-text";
import { AppFrame } from "@/components/frame/app-frame";
import { MiniLaunches } from "@/components/frame/launch-lists";
import { Badge } from "@/components/ui/badge";
import { detailView } from "@/lib/launch-detail";
import { isScheduled } from "@/lib/launch-view";
import { LAUNCH_COMPANIES } from "@/lib/space-companies";
import { useNow } from "@/lib/use-now";
import { useStoredIds } from "@/lib/use-stored-ids";
import { cn } from "@/lib/utils";
import type { Launch, LaunchDetail } from "@/types/launch";
import { CalendarButton, FavoriteButton, WatchButton } from "./launch-actions";
import { LaunchHeader } from "./launch-header";
import { LaunchHero } from "./launch-hero";
import { LaunchFacts, LaunchLinks } from "./launch-info";
import { LaunchTimeline } from "./launch-timeline";
import { Panel } from "./panel";
import { VideoPanel } from "./video-panel";

// 왼쪽은 한 줄로 읽어 내려가고 댓글은 오른쪽에 붙는다. 내용이 없는 칸은 두지 않는다.
export function LaunchDetailView({ launch, upcoming, previous }: { launch: LaunchDetail; upcoming: Launch[]; previous: Launch[] }) {
  const now = useNow();
  const favorites = useStoredIds("jigu-favorites");
  const recent = useStoredIds("jigu-recent", 8);
  const { push } = recent;
  useEffect(() => push(launch.id), [push, launch.id]);

  const view = detailView(launch);
  const hero = view.players.length === 0;
  const { timeline } = launch.details;
  const mission = view.orbit !== null || view.description !== null;
  const company = LAUNCH_COMPANIES.find((c) => c.providerName === launch.providerName);
  const related = [...upcoming, ...previous]
    .filter((l) => l.providerName === launch.providerName && l.id !== launch.id)
    .slice(0, 5);

  const favorite = { on: favorites.ids.includes(launch.id), onToggle: () => favorites.toggle(launch.id) };

  return (
    <AppFrame upcoming={upcoming} previous={previous} now={now} favorites={favorites} recent={recent}>
      <main>
        {!hero && (
          <LaunchHeader launch={launch} view={view} now={now} actions={
            <>
              <WatchButton view={view} />
              {isScheduled(launch) && <CalendarButton launchId={launch.id} />}
              {/* 관심 숨김: <FavoriteButton {...favorite} /> */}
            </>
          } />
        )}
        <div className="flex flex-col xl:flex-row">
          <div className="flex min-w-0 flex-1 flex-col xl:border-r">
            {hero ? (
              <LaunchHero launch={launch} live={view.live} now={now} actions={(onImage) => (
                <>
                  <WatchButton view={view} />
                  {/* 관심 숨김: <FavoriteButton {...favorite} labeled /> */}
                  {isScheduled(launch) && (
                    <CalendarButton launchId={launch.id} labeled className={cn(onImage && "border-white/60 bg-transparent text-white dark:border-white/60 dark:bg-transparent")} />
                  )}
                </>
              )} />
            ) : (
              <VideoPanel view={view} />
            )}
            {(mission || company) && (
              <Panel title={mission ? "임무" : `${company!.name} 주가`}>
                {mission && (
                  <div className="flex flex-col items-start gap-3">
                    {view.orbit && <Badge variant="outline">{view.orbit}</Badge>}
                    {view.description && <div className="w-full text-muted-foreground"><ExpandableText text={view.description} /></div>}
                  </div>
                )}
                {company && (
                  <div className={cn("max-w-xs", mission && "mt-3 border-t pt-3")}>
                    {mission && <p className="px-3 text-xs font-semibold">{company.name} 주가</p>}
                    <CompanyQuote company={company} />
                  </div>
                )}
              </Panel>
            )}
            {timeline.length > 0 && <LaunchTimeline events={timeline} live={view.live} />}
            <Panel title="발사 정보"><LaunchFacts launch={launch} /></Panel>
            {view.links.length > 0 && <Panel title="라이브와 관련 링크"><LaunchLinks links={view.links} /></Panel>}
            {related.length > 0 && (
              <Panel title="같은 기업의 발사">
                <MiniLaunches launches={related} now={now} emptyText="" favorites={favorites.ids} onFavorite={favorites.toggle} />
              </Panel>
            )}
          </div>
          {/* 댓글이 적으면 칸도 작고, 많아지면 화면 높이에서 멈추고 안에서 넘긴다. 머리가 있으면 그만큼 낮다. */}
          <Comments launchId={launch.id} className={cn("shrink-0 xl:sticky xl:top-16 xl:w-[22rem] xl:self-start xl:border-b-0", hero ? "xl:max-h-[calc(100vh-7rem)]" : "xl:max-h-[calc(100vh-13.5rem)]")} />
        </div>
      </main>
    </AppFrame>
  );
}
