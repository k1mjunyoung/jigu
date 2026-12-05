"use client";

import Image from "next/image";
import Link from "next/link";
import { formatClock, formatDay, formatLaunchTime, formatRelative, isDawnInKorea } from "@/lib/format-time";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { thumbnailAttempts } from "@/lib/launch-image";
import { groupByDay, rowStatusLabel } from "@/lib/launch-view";
import { useLaunchImage } from "@/lib/use-launch-image";
import { useNow } from "@/lib/use-now";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";
import { AgencyLogo } from "./agency-logo";
import { LiveBadge } from "./live-bade";
import { Badge } from "./ui/badge";

export function LaunchList({
  launches,
  emptyText,
  showAgency = false,
}: {
  launches: Launch[];
  emptyText?: string;
  showAgency?: boolean;
}) {
  const now = useNow(60_000);
  if (launches.length === 0) return <p className="py-8 text-sm text-muted-foreground">{emptyText}</p>;

  return groupByDay(launches).map(({ day, launches: list }) => (
    <section key={day ?? "undated"}>
      <h3 className="mt-6 text-sm font-semibold text-muted-foreground">
        {day ? formatDay(day) : "날짜 미정"}
        {day && now !== null && <span className="ml-2 font-normal">{formatRelative(list[0].net, "DAY", now)}</span>}
      </h3>
      <ul>
        {list.map((launch) => (
          <LaunchRow key={launch.id} launch={launch} dated={day !== null} showAgency={showAgency} now={now} />
        ))}
      </ul>
    </section>
  ));
}

function LaunchRow({
  launch,
  dated,
  showAgency,
  now,
}: {
  launch: Launch;
  dated: boolean;
  showAgency: boolean;
  now: number | null;
}) {
  const image = useLaunchImage(thumbnailAttempts(launch));
  const { net, netPrecision, statusId } = launch;

  return (
    <li className="border-b">
      <Link
        href={`/launch/${launch.id}`}
        className="grid grid-cols-[3.25rem_3rem_minmax(0,1fr)_auto] items-center gap-3 py-3 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="font-mono text-sm tabular-nums">{formatClock(net, netPrecision)}</span>
        <span className="size-12 overflow-hidden bg-muted">
          {/* 원본을 줄여서 받을 때, 48px 칸을 가로로 긴 사진으로 채우려면 너비가 두 배 넘게 필요하다. */}
          {image && <Image {...image} alt="" width={128} height={128} className="size-12 object-cover" />}
        </span>
        <span className="min-w-0">
          <span className="block break-words">
            <AgencyLogo launch={launch} decorative={showAgency} className="-mt-[3px] mr-1.5 inline-flex align-middle" />
            <span className="text-base font-bold">{koRocket(launch.rocketName)}</span>{" "}
            <span className="text-xs text-muted-foreground">{launch.missionName ?? launch.name}</span>
          </span>
          {!dated && <span className="block text-xs text-muted-foreground">{formatLaunchTime(net, netPrecision)}</span>}
          <span className="block text-xs text-muted-foreground">
            {[showAgency && launch.providerName && koAgency(launch.providerName), koLocation(launch.locationId, launch.locationName)]
              .filter(Boolean)
              .join(", ")}
          </span>
        </span>
        <span className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
          {isDawnInKorea(net, netPrecision) && <Badge variant="outline">새벽</Badge>}
          {launch.webcastLive && <LiveBadge />}
          <span className={cn((statusId === 4 || statusId === 7) && "text-destructive")}>
            {rowStatusLabel(launch, now)}
          </span>
        </span>
      </Link>
    </li>
  );
}
