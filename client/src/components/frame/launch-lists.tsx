"use client";

import Link from "next/link";
import { AgencyLogo } from "@/components/agency-logo";
import { type Agency, remaining } from "@/lib/home-view";
import { koAgency, koRocket } from "@/lib/korean-names";
import type { Launch } from "@/types/launch";
import { HeartButton } from "./heart-button";

export function MiniLaunches({ launches, now, emptyText, favorites, onFavorite }: {
  launches: Launch[];
  now: number | null;
  emptyText: string;
  favorites: string[];
  onFavorite: (id: string) => void;
}) {
  if (launches.length === 0) return <p className="py-6 text-sm text-muted-foreground">{emptyText}</p>;
  return (
    <ul>
      {launches.map((launch) => (
        <li key={launch.id} className="flex items-center gap-3 py-2">
          <Link href={`/launch/${launch.id}`} className="flex min-w-0 flex-1 items-center gap-3">
            <AgencyLogo launch={launch} decorative className="size-10 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{koRocket(launch.rocketName)}</span>
              <span className="block truncate text-xs text-muted-foreground">{launch.missionName ?? launch.name}</span>
            </span>
            <span className="text-right text-xs tabular-nums">{remaining(launch, now)}</span>
          </Link>
          {/* 관심 숨김
          <HeartButton on={favorites.includes(launch.id)} onToggle={() => onFavorite(launch.id)} /> */}
        </li>
      ))}
    </ul>
  );
}

export function AgencyList({ agencies }: { agencies: Agency[] }) {
  return (
    <ul>
      {agencies.map(({ id, sample, upcoming, recent }) => (
        <li key={id}>
          <Link href={`/search?q=${encodeURIComponent(koAgency(sample.providerName))}`}
            className="flex items-center gap-3 py-2 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring">
            <AgencyLogo launch={sample} decorative className="size-10 shrink-0" />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{koAgency(sample.providerName)}</span>
              <span className="block text-xs text-muted-foreground">예정 {upcoming}건, 최근 {recent}건</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
