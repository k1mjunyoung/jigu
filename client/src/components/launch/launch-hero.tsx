import Image from "next/image";
import type { ReactNode } from "react";
import { LiveBadge } from "@/components/live-bade";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatLaunchTime, isDawnInKorea } from "@/lib/format-time";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { photoAttempts } from "@/lib/launch-image";
import { launchStatus } from "@/lib/launch-status";
import { countdownText, isScheduled } from "@/lib/launch-view";
import { useLaunchImage } from "@/lib/use-launch-image";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";

// 재생할 영상이 없는 발사의 큰 상자. 사진 위에 그라데이션을 깔고 발사 정보를 얹는다.
export function LaunchHero({ launch, live, now, actions }: {
  launch: Launch;
  live: boolean;
  now: number | null;
  actions: (onImage: boolean) => ReactNode;
}) {
  const image = useLaunchImage(photoAttempts(launch.imageUrl));
  const { net, netPrecision, statusId, statusName } = launch;

  return (
    <Card className={cn("relative justify-end gap-0 border-b bg-transparent py-0 ring-0", image && "min-h-[440px] text-white sm:min-h-[480px]")}>
      {/* 가로로 긴 원본을 높이에 맞춰 자르므로 좁은 칸에서도 잘리기 전 너비(약 960px)를 받는다. */}
      {image && <Image {...image} alt="" fill priority sizes="(min-width: 96rem) 100vw, 960px" className="object-cover object-top" />}
      <div className={cn("relative flex flex-col gap-1 px-5 pb-5", image ? "hero-scrim pt-28" : "pt-5")}>
        <h1 className="text-xl font-bold break-words">{koRocket(launch.rocketName)}</h1>
        <p className="text-sm break-words">
          {[launch.missionName ?? launch.name, koAgency(launch.providerName)].filter(Boolean).join(", ")}
        </p>
        {isScheduled(launch) && (
          // 숫자 폭은 tabular-nums로 맞춘다. 고정폭 글꼴은 "5일 뒤"의 띄어쓰기를 벌린다.
          <p className="text-[clamp(2.25rem,10vw,3.75rem)] leading-tight font-extrabold tabular-nums">
            {(now !== null && countdownText(launch, now)) || " "}
          </p>
        )}
        <p className="flex flex-wrap items-center gap-2 text-base">
          {formatLaunchTime(net, netPrecision)}
          {isDawnInKorea(net, netPrecision) && <Badge variant="outline" className="border-current text-current">새벽</Badge>}
          <Badge variant="outline" className="border-current text-current">{launchStatus(statusId, statusName).label}</Badge>
          {live && <LiveBadge />}
        </p>
        <p className="text-sm">{koLocation(launch.locationId, launch.locationName)}</p>
        <div className="mt-3 flex flex-wrap gap-2 empty:hidden">{actions(image !== null)}</div>
      </div>
    </Card>
  );
}
