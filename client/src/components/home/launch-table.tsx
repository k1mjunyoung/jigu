"use client";

import Link from "next/link";
import { AgencyLogo } from "@/components/agency-logo";
import { HeartButton } from "@/components/frame/heart-button";
import { LiveBadge } from "@/components/live-bade";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { isDawnInKorea } from "@/lib/format-time";
import { remaining, shortTime } from "@/lib/home-view";
import { koAgency, koProviderCountry, koRocket, koSite } from "@/lib/korean-names";
import { rowStatusLabel } from "@/lib/launch-view";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";

// 표의 폭은 옆 패널에 따라 달라지므로 화면이 아니라 표가 놓인 영역의 폭으로 칸을 편다.
// 30rem부터 기업과 국가, 40rem부터 국가 이름과 상태, 45.5rem부터 발사장, 62rem부터 순서와 발사 시각.
const RANK = "hidden w-8 text-center @[62rem]:table-cell";
const COMPANY = "hidden @[30rem]:table-cell";
const COUNTRY = "hidden px-1 @[30rem]:table-cell";
const STATUS = "hidden px-1 text-right @[40rem]:table-cell";
const TIME = "hidden @[62rem]:table-cell";
const SITE = "hidden @[45.5rem]:table-cell";
// 긴 이름은 자르지 않고 두 줄로 접는다.
const TWO_LINES = "line-clamp-2 whitespace-normal break-keep";

export function LaunchTable({ launches, now, emptyText, favorites, onFavorite, selectedId, onSelect, timeLabel = "남은 시간" }: {
  launches: Launch[];
  now: number | null;
  emptyText: string;
  favorites: string[];
  onFavorite: (id: string) => void;
  selectedId?: string;
  onSelect: (id: string) => void;
  timeLabel?: string; // 지금부터의 차이를 보여주는 칸의 이름
}) {
  if (launches.length === 0) return <p className="py-16 text-center text-sm text-muted-foreground">{emptyText}</p>;
  return (
    <div className="@container">
      <Table>
        <TableHeader>
          <TableRow>
            {/* 관심 숨김
            <TableHead className="w-8 px-0 @[30rem]:w-10 @[30rem]:px-1"><span className="sr-only">관심</span></TableHead> */}
            <TableHead className={RANK}>순서</TableHead>
            <TableHead>발사</TableHead>
            <TableHead className={COMPANY}>기업</TableHead>
            <TableHead className={COUNTRY}>국가</TableHead>
            <TableHead className={TIME}>발사 시각 (KST)</TableHead>
            <TableHead className="text-right">{timeLabel}</TableHead>
            <TableHead className={STATUS}>상태</TableHead>
            <TableHead className={SITE}>발사장</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {launches.map((launch, i) => {
            const country = koProviderCountry(launch.providerName, launch.providerCountryCode);
            return (
              <TableRow key={launch.id} data-state={selectedId === launch.id ? "selected" : undefined}
                // 이름 링크를 누른 것은 링크에 맡긴다. 줄까지 받으면 두 번 이동하고, 새 탭으로 열어도 지금 화면이 바뀐다.
                onClick={(e) => { if (!(e.target as Element).closest("a")) onSelect(launch.id); }} className="h-16 cursor-pointer">
                {/* 관심 숨김
                <TableCell className="px-0 @[30rem]:px-1">
                  <HeartButton on={favorites.includes(launch.id)} onToggle={() => onFavorite(launch.id)} />
                </TableCell> */}
                <TableCell className={cn(RANK, "text-sm tabular-nums text-muted-foreground")}>{i + 1}</TableCell>
                <TableCell className="w-full max-w-0 @[30rem]:min-w-44 @[45.5rem]:min-w-52">
                  <Link href={`/launch/${launch.id}`} className="flex items-center gap-3">
                    <AgencyLogo launch={launch} decorative className="hidden size-9 shrink-0 @[22rem]:flex" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {koRocket(launch.rocketName)}
                        {country && <span className="ml-1.5 @[30rem]:hidden" role="img" aria-label={country.name}>{country.flag}</span>}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">{launch.missionName ?? launch.name}</span>
                      <span className="block truncate text-xs text-muted-foreground @[62rem]:hidden">{shortTime(launch, now)}</span>
                    </span>
                  </Link>
                </TableCell>
                <TableCell className={cn(COMPANY, "text-sm")}>
                  <span className={cn(TWO_LINES, "w-24 @[40rem]:w-28 @[62rem]:w-40")} title={koAgency(launch.providerName)}>{koAgency(launch.providerName)}</span>
                </TableCell>
                <TableCell className={cn(COUNTRY, "text-sm whitespace-nowrap")}>
                  {country ? (
                    <span title={country.name}>
                      <span aria-hidden className="@[40rem]:mr-1.5">{country.flag}</span>
                      <span className="sr-only @[40rem]:not-sr-only @[40rem]:whitespace-nowrap">{country.name}</span>
                    </span>
                  ) : "-"}
                </TableCell>
                <TableCell className={cn(TIME, "text-sm whitespace-nowrap")}>
                  {shortTime(launch, now)}
                  {isDawnInKorea(launch.net, launch.netPrecision) && <Badge variant="outline" className="ml-2">새벽</Badge>}
                </TableCell>
                <TableCell className="text-right text-sm font-semibold whitespace-nowrap tabular-nums">{remaining(launch, now)}</TableCell>
                <TableCell className={cn(STATUS, "text-xs whitespace-nowrap")}>
                  {launch.webcastLive ? <LiveBadge /> : (
                    <span className={cn("text-muted-foreground", launch.statusId === 3 && "text-emerald-400", (launch.statusId === 4 || launch.statusId === 7) && "text-destructive")}>
                      {rowStatusLabel(launch, now)}
                    </span>
                  )}
                </TableCell>
                <TableCell className={cn(SITE, "text-xs text-muted-foreground")}>
                  <span className={cn(TWO_LINES, "w-24 @[62rem]:w-48")} title={koSite(launch.locationId, launch.locationName)}>{koSite(launch.locationId, launch.locationName)}</span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
