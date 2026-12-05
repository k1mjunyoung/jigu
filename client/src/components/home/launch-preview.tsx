"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { remaining, shortTime } from "@/lib/home-view";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { photoAttempts } from "@/lib/launch-image";
import { isScheduled } from "@/lib/launch-view";
import { useLaunchImage } from "@/lib/use-launch-image";
import type { Launch } from "@/types/launch";

// 표에서 고른 발사를 옆에서 보여준다.
export function LaunchPreview({ launch, now }: { launch: Launch; now: number | null }) {
  const image = useLaunchImage(photoAttempts(launch.imageUrl));
  return (
    <div className="flex flex-col gap-3">
      <div className="relative h-36 overflow-hidden rounded-lg bg-muted">
        {image && <Image {...image} alt="" fill sizes="400px" className="object-cover object-top" />}
      </div>
      <div>
        <p className="text-lg font-bold">{koRocket(launch.rocketName)}</p>
        <p className="text-sm text-muted-foreground">{launch.missionName ?? launch.name}, {koAgency(launch.providerName)}</p>
      </div>
      <p className="text-3xl font-extrabold tabular-nums">{remaining(launch, now)}</p>
      <dl className="grid grid-cols-[4rem_1fr] gap-y-1 text-sm">
        <dt className="text-muted-foreground">시각</dt><dd>{shortTime(launch, now)}</dd>
        <dt className="text-muted-foreground">발사장</dt><dd>{koLocation(launch.locationId, launch.locationName)}</dd>
        {launch.missionOrbit && (<><dt className="text-muted-foreground">궤도</dt><dd>{launch.missionOrbit}</dd></>)}
      </dl>
      {launch.missionDescription && <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">{launch.missionDescription}</p>}
      <div className="flex gap-2">
        <Button asChild className="flex-1"><Link href={`/launch/${launch.id}`}>상세 보기</Link></Button>
        {isScheduled(launch) && (
          <Button asChild variant="outline" className="flex-1"><a href={`/launch/${launch.id}/calendar.ics`}>캘린더에 추가</a></Button>
        )}
      </div>
    </div>
  );
}
