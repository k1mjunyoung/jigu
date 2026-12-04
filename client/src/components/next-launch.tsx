"use client";

import Link from "next/link";
import { pickNextLaunch } from "@/lib/launch-view";
import { useNow } from "@/lib/use-now";
import type { Launch } from "@/types/launch";
import { LaunchHero } from "./launch-hero";
import { Button } from "./ui/button";

export function NextLaunch({ launches }: { launches: Launch[] }) {
  const now = useNow();
  const launch = pickNextLaunch(launches, now);
  if (!launch) return null;

  return (
    <LaunchHero
      key={launch.id}
      launch={launch}
      now={now}
      title="h2"
      action={
        <Button asChild size="lg" className="px-4">
          <Link href={`/launch/${launch.id}`}>상세 보기</Link>
        </Button>
      }
    />
  );
}
