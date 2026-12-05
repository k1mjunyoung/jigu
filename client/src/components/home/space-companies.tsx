"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { AgencyLogo } from "@/components/agency-logo";
import { TextLink } from "@/components/info-page";
import { Button } from "@/components/ui/button";
import { formatRelative } from "@/lib/format-time";
import { remaining } from "@/lib/home-view";
import { koRocket } from "@/lib/korean-names";
import { launchStatus } from "@/lib/launch-status";
import { companyLaunches, LAUNCH_COMPANIES, OTHER_COMPANIES, type SpaceCompany } from "@/lib/space-companies";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";

const LINE = "flex h-auto w-full flex-col items-stretch gap-0 px-3 py-1 text-left";

// 위젯 101px 안에 시세 상자와 TradingView 표시 줄이 들어간다. 표시 줄은 이용 조건이라 지우지 않는다.
function Quote({ company }: { company: SpaceCompany }) {
  return (
    <iframe
      src={`/tradingview-quote.html?symbol=${company.symbol}`}
      title={`${company.name} 시세`}
      loading="lazy"
      className="block h-[101px] w-full border-0 [color-scheme:normal]"
    />
  );
}

function LaunchName({ launch }: { launch: Launch }) {
  return <>{koRocket(launch.rocketName)}, {launch.missionName ?? launch.name}</>;
}

function LaunchCompanyTile({ company, upcoming, previous, now, onOpen, className }: {
  company: (typeof LAUNCH_COMPANIES)[number];
  upcoming: Launch[];
  previous: Launch[];
  now: number | null;
  onOpen: (id: string) => void;
  className?: string;
}) {
  const { next, last } = companyLaunches(company.providerName, upcoming, previous, now);
  const sample = next ?? last;
  return (
    <div className={cn("row-span-2 flex h-64 min-w-0 snap-start flex-col gap-1 py-1", className)}>
      <p className="flex items-center gap-1.5 px-3 text-xs font-semibold">
        {sample && <AgencyLogo launch={sample} decorative className="size-4" />}
        <span className="truncate">{company.name}</span>
      </p>
      <Quote company={company} />
      {last && (
        <Button variant="ghost" className={LINE} onClick={() => onOpen(last.id)}>
          <span className="flex justify-between gap-2 text-[11px]">
            <span className="font-normal text-muted-foreground">
              최근 발사{" "}
              <span className={cn("font-semibold", last.statusId === 3 ? "text-emerald-400" : "text-amber-300")}>
                {launchStatus(last.statusId, last.statusName).label}
              </span>
            </span>
            <span className="tabular-nums">{now !== null && formatRelative(last.net, last.netPrecision, now)}</span>
          </span>
          <span className="truncate text-xs font-semibold"><LaunchName launch={last} /></span>
        </Button>
      )}
      {next ? (
        <Button variant="ghost" className={cn(LINE, "tabular-nums")} onClick={() => onOpen(next.id)}>
          <span className="text-[11px] font-normal text-muted-foreground">다음 발사</span>
          <span className="text-xl font-bold">{remaining(next, now)}</span>
          <span className="truncate text-[11px] font-normal text-muted-foreground"><LaunchName launch={next} /></span>
        </Button>
      ) : (
        <p className="px-3 text-xs font-semibold">정해진 발사 없음</p>
      )}
    </div>
  );
}

// 열이 넘치면 좌우 넘김 버튼을 보여준다. 버튼은 위젯 아래 글자를 가리지 않는 높이에 둔다.
function Pager({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: false });
  const update = () => {
    const el = ref.current;
    if (el) setEdge({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    const observer = new ResizeObserver(update);
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const move = (direction: 1 | -1) =>
    ref.current?.scrollBy({ left: direction * ref.current.clientWidth * 0.7, behavior: "smooth" });
  const arrow = "absolute top-[6.9rem] -translate-y-1/2 rounded-full";
  return (
    <div className="relative">
      {/* 한 칸이 250px보다 좁으면 티커가 잘리므로 화면이 아니라 이 영역의 폭으로 열 수를 정한다. */}
      <div
        ref={ref}
        onScroll={update}
        className="grid snap-x grid-flow-col grid-rows-2 overflow-x-auto [scrollbar-width:none] auto-cols-[85%] @[700px]:auto-cols-[calc(100%/3)] @[960px]:auto-cols-[25%] @[1250px]:auto-cols-[minmax(0,1fr)]"
      >
        {children}
      </div>
      {edge.left && (
        <Button variant="secondary" size="icon-sm" aria-label="이전 기업" className={cn(arrow, "left-0")} onClick={() => move(-1)}>
          <CaretLeftIcon />
        </Button>
      )}
      {edge.right && (
        <Button variant="secondary" size="icon-sm" aria-label="다음 기업" className={cn(arrow, "right-0")} onClick={() => move(1)}>
          <CaretRightIcon />
        </Button>
      )}
    </div>
  );
}

export function SpaceCompanies(props: {
  upcoming: Launch[];
  previous: Launch[];
  now: number | null;
  onOpen: (id: string) => void;
}) {
  return (
    <section aria-label="미국 우주 기업" className="@container mt-4 border-b pb-3">
      <div className="mb-1 flex flex-wrap items-center gap-x-2">
        <h2 className="text-sm font-bold">미국 우주 기업</h2>
        <p className="text-xs text-muted-foreground">
          <TextLink href="https://www.tradingview.com/">TradingView</TextLink> 지연 시세, 투자 권유가 아닙니다
        </p>
      </div>
      <Pager>
        {LAUNCH_COMPANIES.map((company, i) => (
          <LaunchCompanyTile key={company.symbol} company={company} {...props} className={cn(i > 0 && "border-l")} />
        ))}
        {OTHER_COMPANIES.map((company) => (
          <div key={company.symbol} className="flex h-32 min-w-0 snap-start flex-col border-l pt-1">
            <p className="flex h-5 items-center justify-between gap-2 px-3 text-xs">
              <span className="truncate font-semibold">{company.name}</span>
              <span className="shrink-0 text-[11px] text-muted-foreground">{company.business}</span>
            </p>
            <Quote company={company} />
          </div>
        ))}
      </Pager>
    </section>
  );
}
