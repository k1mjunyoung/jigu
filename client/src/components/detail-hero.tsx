"use client";

import { useNow } from "@/lib/use-now";
import type { Launch } from "@/types/launch";
import { LaunchHero } from "./launch-hero";
import { Button } from "./ui/button";

export interface WatchLink {
  href: string;
  label: string;
}

export function DetailHero({ launch, watch }: { launch: Launch; watch: WatchLink | null }) {
  const now = useNow();
  // 같은 화면의 영상은 그 자리로 내려가고, 밖의 영상은 새 창으로 연다.
  const external = watch !== null && !watch.href.startsWith("#");

  return (
    <LaunchHero
      launch={launch}
      now={now}
      title="h1"
      showConfirmed
      action={
        watch && (
          <Button asChild size="lg" className="px-4">
            <a href={watch.href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
              {watch.label}
            </a>
          </Button>
        )
      }
    />
  );
}
