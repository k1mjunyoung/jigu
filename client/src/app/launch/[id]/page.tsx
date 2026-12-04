import { CountdownTimer } from "@/components/countdown-timer";
import { LiveBadge } from "@/components/live-bade";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLaunchById } from "@/lib/fetch-launches";
import type { Metadata } from "next";
import {
  formatLaunchTime,
  formatTimelineOffset,
  hasCalendarDate,
  isDawnInKorea,
} from "@/lib/format-time";
import { Button } from "@/components/ui/button";
import fetchLaunch from "@/lib/fetch-launch";
import { detailRevalidate } from "@/lib/detail-policy";
import { youtubeId } from "@/lib/videos";
import { notFound } from "next/navigation";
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

// 빌드에서 상세 API를 100번 부르지 않도록 첫 방문 때 만들고 캐시한다.
export async function generateStaticParams() {
  return [];
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const listed = await getLaunchById(id);
  if (!listed) notFound();

  // 시각과 상태는 5분마다 갱신되는 목록 값을 쓰고, 상세에만 있는 값을 더한다.
  const cacheSeconds = detailRevalidate(listed.net, Date.now());
  const detail = cacheSeconds ? await fetchLaunch(id, cacheSeconds) : null;
  const launch = {
    ...listed,
    vid_urls: detail?.vid_urls ?? [],
    info_urls: detail?.info_urls ?? [],
    timeline: detail?.timeline ?? [],
  };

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
    info_urls,
    webcast_live,
  } = launch;

  const videos = [...vid_urls].sort((a, b) => a.priority - b.priority);
  const youtubeVid = videos.find((v) => youtubeId(v.url) !== null);
  const embedId = youtubeVid ? youtubeId(youtubeVid.url) : null;
  const isLive = webcast_live || videos.some((v) => v.live);
  const links = [
    ...videos.map((v) => ({
      url: v.url,
      label: v.title || v.source,
      kind: v.live ? "생중계" : "영상",
      by: v.publisher || v.source,
    })),
    ...info_urls.map((i) => ({
      url: i.url,
      label: i.title || i.source,
      kind: "정보",
      by: i.source,
    })),
  ].filter((link) => /^https?:\/\//.test(link.url));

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

      {!COMPLETED_STATUS_IDS.has(status.id) &&
        hasCalendarDate(precision) && (
          <Button asChild variant="outline">
            <a href={`/launch/${id}/calendar.ics`}>캘린더에 추가 (ICS)</a>
          </Button>
        )}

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
      {embedId && (
        <div className="aspect-video w-full overflow-hidden rounded-lg">
          <iframe
            src={`https://www.youtube.com/embed/${embedId}${isLive ? "?autoplay=1" : ""}`}
            title="발사 영상"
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
            <CardTitle className="text-base">임무</CardTitle>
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

      {links.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">라이브와 관련 링크</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 hover:underline underline-offset-4"
              >
                <span className="text-muted-foreground min-w-[60px] shrink-0">
                  {link.kind}
                </span>
                <span className="break-all">
                  {link.label}
                  <span className="text-muted-foreground ml-2">{link.by}</span>
                </span>
              </a>
            ))}
          </CardContent>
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

      {launch.timeline.length > 0 && (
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
                <span className="tabular-nums">
                  {formatTimelineOffset(event.relative_time)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
