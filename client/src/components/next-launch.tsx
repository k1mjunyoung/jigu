"use client";

import Image from "next/image";
import Link from "next/link";
import { formatDuration, formatLaunchTime, formatRelative, hasCalendarDate, isDawnInKorea, toPrecision } from "@/lib/format-time";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { launchStatus } from "@/lib/launch-status";
import { pickNextLaunch } from "@/lib/launch-view";
import { useLaunchImage } from "@/lib/use-launch-image";
import { useNow } from "@/lib/use-now";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";
import { LiveBadge } from "./live-bade";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function NextLaunch({ launches }: { launches: Launch[] }) {
  const now = useNow();
  const launch = pickNextLaunch(launches, now);
  if (!launch) return null;
  return <Hero key={launch.id} launch={launch} now={now} />;
}

function Hero({ launch, now }: { launch: Launch; now: number | null }) {
  const image = useLaunchImage(launch.imageUrl, { originalOnFailure: true });
  const { net, netPrecision, statusId, statusName } = launch;
  // 분 단위까지 확정된 발사만 초 단위로 센다.
  const countdown =
    now === null
      ? null
      : toPrecision(netPrecision) === "time"
        ? formatDuration(Date.parse(net) - now)
        : formatRelative(net, netPrecision, now);

  return (
    <Card
      className={cn(
        "relative justify-end gap-0 py-0",
        image && "min-h-[440px] text-white sm:min-h-[480px]",
      )}
    >
      {/* 가로로 긴 원본을 높이에 맞춰 자르므로 칸 너비가 아니라 잘리기 전 너비(약 960px)를 받는다. */}
      {image && <Image {...image} alt="" fill priority sizes="960px" className="object-cover object-top" />}
      <div className={cn("relative flex flex-col gap-1 px-5 pb-5", image ? "hero-scrim pt-28" : "pt-5")}>
        <h2 className="text-xl font-bold">{koRocket(launch.rocketName)}</h2>
        <p className="text-sm">
          {[launch.missionName ?? launch.name, koAgency(launch.providerName)].filter(Boolean).join(", ")}
        </p>
        <p className="font-mono text-[clamp(2.25rem,10vw,3.75rem)] leading-tight font-extrabold tabular-nums">
          {countdown ?? " "}
        </p>
        <p className="flex flex-wrap items-center gap-2 text-base">
          {formatLaunchTime(net, netPrecision)}
          {isDawnInKorea(net, netPrecision) && <Badge variant="outline" className="border-current text-current">새벽</Badge>}
          {statusId !== 1 && (
            <Badge variant="outline" className="border-current text-current">
              {launchStatus(statusId, statusName).label}
            </Badge>
          )}
          {launch.webcastLive && <LiveBadge />}
        </p>
        <p className="text-sm">{koLocation(launch.locationId, launch.locationName)}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild size="lg" className="px-4">
            <Link href={`/launch/${launch.id}`}>상세 보기</Link>
          </Button>
          {hasCalendarDate(netPrecision) && (
            <Button asChild size="lg" variant="outline" className={cn("px-4", image && "border-white/60 bg-transparent text-white dark:border-white/60 dark:bg-transparent")}>
              <a href={`/launch/${launch.id}/calendar.ics`}>캘린더에 추가</a>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
