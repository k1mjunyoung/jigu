"use client";

import { Launch } from "@/types/launch";
import Link from "next/link";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { useState } from "react";
import {
  formatCountdown,
  formatLaunchTime,
  formatRelative,
  isDawnInKorea,
  toPrecision,
} from "@/lib/format-time";
import { useNow } from "@/lib/use-now";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { Badge } from "./ui/badge";
import { StatusBadge } from "./status-badge";
import { LiveBadge } from "./live-bade";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const AGENCY_LOGO: Record<number, string> = {
  121: "/agency/spacex.svg",
  124: "/agency/ula.svg",
  147: "/agency/rocketlab.svg",
  31: "/agency/isro.svg",
  115: "/agency/arianespace.svg",
  98: "/agency/mitsubishi.svg",
  41: "/agency/kari.jpg",
  88: "/agency/casc.webp",
  63: "/agency/roscosmos.png",
};

export default function LaunchItem({
  id,
  name,
  status,
  net,
  rocket,
  mission,
  launch_service_provider,
  image,
  vid_urls,
  webcast_live,
  pad,
  net_precision,
}: Launch) {
  const [imageError, setImageError] = useState(false);
  const now = useNow();

  const youtubeUrl = vid_urls?.find((v) => v.source === "youtube.com");
  const isLive = webcast_live || youtubeUrl?.live === true;
  const localLogo = AGENCY_LOGO[launch_service_provider.id];

  const getFlagEmoji = (alpha2: string) =>
    [...alpha2.toUpperCase()]
      .map((c) => String.fromCodePoint(0x1f1e6 - 65 + c.charCodeAt(0)))
      .join("");

  const showImage = image && !imageError;

  const precision = net_precision?.abbrev;
  const relative = now === null ? null : formatRelative(net, precision, now);
  const countdown =
    now !== null && toPrecision(precision) === "time"
      ? formatCountdown(new Date(net).getTime() - now)
      : null;

  const hasResult = [3, 4, 7].includes(status.id);

  return (
    <Card className="mx-auto w-full mt-8 pt-0">
      <div className="aspect-video w-full overflow-hidden bg-muted flex items-center justify-center">
        {showImage ? (
          <img
            src={image.image_url}
            alt={name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover brightness-60 dark:brightness-90"
          />
        ) : (
          <span className="text-muted-foreground text-sm font-medium">
            NO IMAGE
          </span>
        )}
      </div>
      <CardHeader>
        <CardAction>
          {isLive && <LiveBadge />}
          {/* {!isLive && youtubeUrl && <Badge variant="default">LIVE</Badge>} */}
          <StatusBadge status={status} />
        </CardAction>

        <CardTitle>{koRocket(rocket.configuration.name)}</CardTitle>
        <CardDescription className="text-current">
          <div className="flex items-center gap-2 mb-1">
            <Avatar className="h-6 w-6 dark:bg-white">
              <AvatarImage
                className="object-contain p-0.5"
                src={localLogo ?? ""}
                alt={launch_service_provider.name}
              />
              <AvatarFallback className="text-[9px]">
                {launch_service_provider.abbrev}
              </AvatarFallback>
            </Avatar>
            <span className="text-current">
              {koAgency(launch_service_provider.name)}
              {launch_service_provider.country?.[0] && (
                <span className="ml-1">
                  {getFlagEmoji(
                    launch_service_provider.country[0].alpha_2_code,
                  )}
                </span>
              )}
            </span>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        <div>{mission?.name}</div>
        <div>{koLocation(pad.location)}</div>
        <div className="text-xs">{pad.name}</div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <div className="flex flex-col items-center">
          <p className="text-muted-foreground">
            {formatLaunchTime(net, precision)}
            {isDawnInKorea(net, precision) && (
              <Badge variant="secondary" className="ml-2">
                새벽
              </Badge>
            )}
          </p>
          {!hasResult && relative && (
            <p className="text-sm tabular-nums">
              {countdown ? `${relative} · ${countdown}` : relative}
            </p>
          )}
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/launch/${id}`}>View Event</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
