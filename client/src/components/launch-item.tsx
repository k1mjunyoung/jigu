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
import { useEffect, useState } from "react";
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
}: Launch) {
  const [imageError, setImageError] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const youtubeUrl = vid_urls?.find((v) => v.source === "youtube.com");
  const isLive = webcast_live || youtubeUrl?.live === true;
  const localLogo = AGENCY_LOGO[launch_service_provider.id];

  const getFlagEmoji = (alpha2: string) =>
    [...alpha2.toUpperCase()]
      .map((c) => String.fromCodePoint(0x1f1e6 - 65 + c.charCodeAt(0)))
      .join("");

  const formattedDate = new Date(net).toLocaleString(navigator.language, {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  });

  const showImage = image && !imageError;

  useEffect(() => {
    const target = new Date(net).getTime();

    const update = () => {
      const diff = target - Date.now();
      setCountdown(diff);
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [net]);

  const formatCountdown = (ms: number) => {
    const abs = Math.abs(ms); // 음수여도 절댓값으로 계산
    const s = Math.floor(abs / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;

    const hms = `${String(h).padStart(
      2,
      "0",
    )}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

    if (ms >= 0) {
      return d > 0 ? `D-${d}` : `T-${hms}`;
    } else {
      return d > 0 ? `D+${d}` : `T+${hms}`;
    }
  };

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

        <CardTitle>{rocket.configuration.name}</CardTitle>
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
              {launch_service_provider.name}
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
        <div>{pad.name}</div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <div className="flex flex-col items-center">
          <p className="text-muted-foreground">{formattedDate}</p>
          {countdown !== null && !hasResult && (
            <p className="text-sm tabular-nums">{formatCountdown(countdown)}</p>
          )}
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/launch/${id}`}>View Event</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
