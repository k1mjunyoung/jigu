"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { formatLaunchTime, isDawnInKorea } from "@/lib/format-time";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { photoAttempts } from "@/lib/launch-image";
import { launchStatus } from "@/lib/launch-status";
import { countdownText, isScheduled } from "@/lib/launch-view";
import { useLaunchImage } from "@/lib/use-launch-image";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";
import { LiveBadge } from "./live-bade";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

// 홈과 상세 화면의 큰 상자. 사진 위에 그라데이션을 깔고 발사 정보를 얹는다.
export function LaunchHero({
  launch,
  now,
  title: Title,
  action,
  showConfirmed = false,
}: {
  launch: Launch;
  now: number | null;
  title: "h1" | "h2";
  action?: ReactNode;
  showConfirmed?: boolean;
}) {
  const image = useLaunchImage(photoAttempts(launch.imageUrl));
  const { net, netPrecision, statusId, statusName } = launch;
  const scheduled = isScheduled(launch);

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
        <Title className="text-xl font-bold break-words">{koRocket(launch.rocketName)}</Title>
        <p className="text-sm break-words">
          {[launch.missionName ?? launch.name, koAgency(launch.providerName)].filter(Boolean).join(", ")}
        </p>
        {scheduled && (
          <p className="font-mono text-[clamp(2.25rem,10vw,3.75rem)] leading-tight font-extrabold tabular-nums">
            {(now !== null && countdownText(launch, now)) || " "}
          </p>
        )}
        <p className="flex flex-wrap items-center gap-2 text-base">
          {formatLaunchTime(net, netPrecision)}
          {isDawnInKorea(net, netPrecision) && <Badge variant="outline" className="border-current text-current">새벽</Badge>}
          {(showConfirmed || statusId !== 1) && (
            <Badge variant="outline" className="border-current text-current">
              {launchStatus(statusId, statusName).label}
            </Badge>
          )}
          {launch.webcastLive && <LiveBadge />}
        </p>
        <p className="text-sm">{koLocation(launch.locationId, launch.locationName)}</p>
        {(action || scheduled) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {action}
            {scheduled && (
              <Button asChild size="lg" variant="outline" className={cn("px-4", image && "border-white/60 bg-transparent text-white dark:border-white/60 dark:bg-transparent")}>
                <a href={`/launch/${launch.id}/calendar.ics`}>캘린더에 추가</a>
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
