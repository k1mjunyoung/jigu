import { CountdownTimer } from "@/components/countdown-timer";
import { LiveBadge } from "@/components/live-bade";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllLaunches, getLaunchById } from "@/lib/fetch-launches";
import type { Metadata } from "next";
import { formatLaunchTime, isDawnInKorea } from "@/lib/format-time";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";

export const revalidate = 300;

const COMPLETED_STATUS_IDS = new Set([3, 4, 7]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const launch = await getLaunchById(id);

  if (!launch) return { title: "발사 정보를 찾을 수 없습니다" };

  const description =
    launch.mission?.description?.slice(0, 160) ??
    `${koRocket(launch.rocket.configuration.name)} 발사 — ${koAgency(launch.launch_service_provider.name)}`;

  return {
    title: launch.name,
    description,
    openGraph: {
      title: launch.name,
      description,
      images: launch.image ? [{ url: launch.image.image_url }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: launch.name,
      description,
      images: launch.image ? [launch.image.image_url] : [],
    },
  };
}

export async function generateStaticParams() {
  const launches = await getAllLaunches();

  return launches.map((launch) => ({
    id: launch.id,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const launch = await getLaunchById(id);
  if (!launch) return <div>Not found</div>;

  const {
    name,
    status,
    net,
    rocket,
    launch_service_provider,
    mission,
    pad,
    image,
    vid_urls,
    webcast_live,
  } = launch;

  const youtubeVid = vid_urls?.find((v) => v.source === "youtube.com");
  const youtubeId = youtubeVid?.url.match(/[?&]v=([^&]+)/)?.[1] ?? null;
  const isLive = webcast_live || youtubeVid?.live === true;

  const precision = launch.net_precision?.abbrev;

  return (
    <div className="flex flex-col gap-4">
      {/* Hero */}
      <div
        className="aspect-video w-full overflow-hidden bg-muted flex items-center justify-center"
        style={{
          backgroundImage: image ? `url('${image.image_url}')` : "none",
        }}
      >
        {image ? (
          <img
            src={image.image_url}
            alt={name}
            className="w-full h-full object-cover brightness-60 dark:brightness-90"
          />
        ) : (
          <span className="text-muted-foreground text-sm font-medium">
            NO IMAGE
          </span>
        )}
      </div>

      {/* 타이틀 */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-black">
          {koRocket(rocket.configuration.name)}
        </h1>
        <div>{mission?.name}</div>

        <div className="flex gap-1">
          {isLive && <LiveBadge />}
          <StatusBadge status={status} />
        </div>
      </div>

      {!COMPLETED_STATUS_IDS.has(status.id) && <CountdownTimer net={net} precision={precision} />}

      {/* 발사 정보 */}
      <Card>
        <CardContent className="flex flex-col gap-3 text-sm">
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              발사 예정
            </span>
            <span>
              {formatLaunchTime(net, precision)}
              {isDawnInKorea(net, precision) && (
                <Badge variant="secondary" className="ml-2">
                  새벽
                </Badge>
              )}
            </span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              로켓
            </span>
            <span>
              {koRocket(rocket.configuration.name)}
              {koRocket(rocket.configuration.name) !==
                rocket.configuration.name && (
                <span className="text-muted-foreground ml-2">
                  {rocket.configuration.name}
                </span>
              )}
            </span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              기관
            </span>
            <span>{koAgency(launch_service_provider.name)}</span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              발사장
            </span>
            <span>
              {koLocation(pad.location)} · {pad.name}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* 미션 */}
      {youtubeId && (
        <div className="aspect-video w-full overflow-hidden rounded-lg">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}${isLive ? "?autoplay=1" : ""}`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}

      {mission && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Mission</CardTitle>
            {mission.name}
            {mission.orbit && (
              <Badge variant="outline">{mission.orbit.name}</Badge>
            )}
          </CardHeader>
          {mission.description && (
            <CardContent
              className="text-sm text-muted-foreground
  leading-relaxed whitespace-pre-line"
            >
              {mission.description}
            </CardContent>
          )}
        </Card>
      )}

      {/* {rocket.launcher_stage?.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">부스터</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            {rocket.launcher_stage.map((stage) => (
              <div key={stage.id} className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">시리얼</span>
                  <span>{stage.launcher.serial_number}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">비행 횟수</span>
                  <span>{stage.launcher_flight_number}번째</span>
                </div>
                {stage.landing && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">착륙 예정</span>
                    <span>{stage.landing.landing_location.name}</span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )} */}

      {(launch.timeline?.length ?? 0) > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">타임라인</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm">
            {launch.timeline.map((event, i) => (
              <div key={i} className="flex justify-between">
                <span className="text-muted-foreground">
                  {event.type.description}
                </span>
                <span className="tabular-nums">{event.relative_time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
