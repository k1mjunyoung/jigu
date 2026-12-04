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
  statusId,
  statusName,
  net,
  netPrecision,
  providerId,
  providerName,
  providerAbbrev,
  providerCountryCode,
  rocketName,
  padName,
  locationId,
  locationName,
  missionName,
  imageUrl,
  webcastLive,
}: Launch) {
  const [imageError, setImageError] = useState(false);
  const now = useNow();

  const localLogo = providerId === null ? undefined : AGENCY_LOGO[providerId];

  const getFlagEmoji = (alpha2: string) =>
    [...alpha2.toUpperCase()]
      .map((c) => String.fromCodePoint(0x1f1e6 - 65 + c.charCodeAt(0)))
      .join("");

  const showImage = imageUrl && !imageError;

  const relative = now === null ? null : formatRelative(net, netPrecision, now);
  const countdown =
    now !== null && toPrecision(netPrecision) === "time"
      ? formatCountdown(new Date(net).getTime() - now)
      : null;

  const hasResult = [3, 4, 7].includes(statusId);

  return (
    <Card className="mx-auto w-full mt-8 pt-0">
      <div className="aspect-video w-full overflow-hidden bg-muted flex items-center justify-center">
        {showImage ? (
          <img
            src={imageUrl}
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
          {webcastLive && <LiveBadge />}
          <StatusBadge id={statusId} name={statusName} />
        </CardAction>

        <CardTitle>{koRocket(rocketName)}</CardTitle>
        <CardDescription className="text-current">
          <div className="flex items-center gap-2 mb-1">
            <Avatar className="h-6 w-6 dark:bg-white">
              <AvatarImage
                className="object-contain p-0.5"
                src={localLogo ?? ""}
                alt={providerName ?? ""}
              />
              <AvatarFallback className="text-[9px]">
                {providerAbbrev}
              </AvatarFallback>
            </Avatar>
            <span className="text-current">
              {koAgency(providerName)}
              {providerCountryCode && (
                <span className="ml-1">
                  {getFlagEmoji(providerCountryCode)}
                </span>
              )}
            </span>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        <div>{missionName}</div>
        <div>{koLocation(locationId, locationName)}</div>
        <div className="text-xs">{padName}</div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <div className="flex flex-col items-center">
          <p className="text-muted-foreground">
            {formatLaunchTime(net, netPrecision)}
            {isDawnInKorea(net, netPrecision) && (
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
