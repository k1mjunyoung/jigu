import { CountdownTimer } from "@/components/countdown-timer";
import { LiveBadge } from "@/components/live-bade";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getLaunch } from "@/lib/api";
import type { Metadata } from "next";
import {
  formatLaunchTime,
  formatTimelineOffset,
  hasCalendarDate,
  isDawnInKorea,
} from "@/lib/format-time";
import { Button } from "@/components/ui/button";
import { youtubeId } from "@/lib/videos";
import { notFound } from "next/navigation";
import { Comments } from "@/components/comments";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";

export const revalidate = 60;

const COMPLETED_STATUS_IDS = new Set([3, 4, 7]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const launch = await getLaunch(id);

  if (!launch) return { title: "발사 정보를 찾을 수 없습니다" };

  const description =
    launch.missionDescription?.slice(0, 160) ??
    `${koRocket(launch.rocketName)} 발사 — ${koAgency(launch.providerName)}`;
  const images = launch.imageUrl ? [launch.imageUrl] : [];

  return {
    title: launch.name,
    description,
    openGraph: { title: launch.name, description, images },
    twitter: {
      card: "summary_large_image",
      title: launch.name,
      description,
      images,
    },
  };
}

// 발사 페이지는 빌드 때 만들지 않고 첫 방문 때 만들어 캐시한다.
export async function generateStaticParams() {
  return [];
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const launch = await getLaunch(id);
  if (!launch) notFound();

  const {
    name,
    statusId,
    statusName,
    net,
    netPrecision,
    providerName,
    rocketName,
    padName,
    locationId,
    locationName,
    missionName,
    missionDescription,
    missionOrbit,
    imageUrl,
    details: { videos, links: infoLinks, timeline },
  } = launch;

  const youtubeVid = videos.find((v) => youtubeId(v.url) !== null);
  const embedId = youtubeVid ? youtubeId(youtubeVid.url) : null;
  const isLive = launch.webcastLive || videos.some((v) => v.live);
  const links = [
    ...videos.map((v) => ({
      url: v.url,
      label: v.title || v.source || v.url,
      kind: v.live ? "생중계" : "영상",
      by: v.publisher || v.source,
    })),
    ...infoLinks.map((i) => ({
      url: i.url,
      label: i.title || i.source || i.url,
      kind: "정보",
      by: i.source,
    })),
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Hero */}
      <div
        className="aspect-video w-full overflow-hidden bg-muted flex items-center justify-center"
        style={{
          backgroundImage: imageUrl ? `url('${imageUrl}')` : "none",
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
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
          {koRocket(rocketName)}
        </h1>
        <div>{missionName}</div>

        <div className="flex gap-1">
          {isLive && <LiveBadge />}
          <StatusBadge id={statusId} name={statusName} />
        </div>
      </div>

      {!COMPLETED_STATUS_IDS.has(statusId) && (
        <CountdownTimer net={net} precision={netPrecision} />
      )}

      {!COMPLETED_STATUS_IDS.has(statusId) &&
        hasCalendarDate(netPrecision) && (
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
              {formatLaunchTime(net, netPrecision)}
              {isDawnInKorea(net, netPrecision) && (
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
              {koRocket(rocketName)}
              {rocketName && koRocket(rocketName) !== rocketName && (
                <span className="text-muted-foreground ml-2">{rocketName}</span>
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
            <span>{koAgency(providerName)}</span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              발사장
            </span>
            <span>
              {koLocation(locationId, locationName)} · {padName}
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

      {missionName && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">임무</CardTitle>
            {missionName}
            {missionOrbit && <Badge variant="outline">{missionOrbit}</Badge>}
          </CardHeader>
          {missionDescription && (
            <CardContent
              className="text-sm text-muted-foreground
  leading-relaxed whitespace-pre-line"
            >
              {missionDescription}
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

      {timeline.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">타임라인</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm">
            {timeline.map((event, i) => (
              <div key={i} className="flex justify-between">
                <span className="text-muted-foreground">
                  {event.label}
                </span>
                <span className="tabular-nums">
                  {formatTimelineOffset(event.relativeTime)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Comments launchId={id} />
    </div>
  );
}
