// 발사 상세가 무엇을 보여줄지 정한다. now가 null이면 현재 시각을 모르는 서버 렌더다.
import { formatLaunchTime, formatRelative, toPrecision } from "./format-time.ts";
import { remaining } from "./home-view.ts";
import { launchStatus } from "./launch-status.ts";
import { isScheduled } from "./launch-view.ts";
import { youtubeId } from "./videos.ts";
import type { Launch, LaunchDetail } from "@/types/launch";

export interface Player {
  embedId: string;
  name: string;
}

export interface OutsideVideo {
  url: string;
  name: string;
}

export interface DetailLink {
  url: string;
  label: string;
  kind: "생중계" | "영상" | "정보";
  by: string | null;
}

export interface DetailView {
  live: boolean;
  players: Player[]; // 화면 안에서 재생하는 영상. 없으면 영상 칸 대신 사진 상자를 둔다.
  outside: OutsideVideo[]; // 새 창에서 여는 영상
  orbit: string | null;
  description: string | null;
  links: DetailLink[];
}

// 원본 데이터는 값이 없을 때 빈 글 대신 자리표시 글을 주기도 한다.
const known = (value: string | null, placeholder: string) =>
  value && value.trim() !== placeholder ? value : null;

export function detailView(launch: LaunchDetail): DetailView {
  const { videos, links } = launch.details;
  const players: Player[] = [];
  const outside: OutsideVideo[] = [];
  videos.forEach((video, i) => {
    const name = video.publisher || video.source || video.title || `영상 ${i + 1}`;
    const embedId = youtubeId(video.url);
    if (embedId) players.push({ embedId, name });
    else outside.push({ url: video.url, name });
  });

  return {
    live: launch.webcastLive || videos.some((video) => video.live),
    players,
    outside,
    orbit: known(launch.missionOrbit, "Unknown"),
    description: known(launch.missionDescription, "Details TBD."),
    links: [
      ...videos.map((video): DetailLink => ({
        url: video.url,
        label: video.title || video.source || video.url,
        kind: video.live ? "생중계" : "영상",
        by: video.publisher || video.source,
      })),
      ...links.map((link): DetailLink => ({
        url: link.url,
        label: link.title || link.source || link.url,
        kind: "정보",
        by: link.source,
      })),
    ],
  };
}

// 상세 화면 머리의 큰 글과 그 옆의 작은 글.
export function headline(launch: Launch, now: number | null): { value: string; caption: string } {
  const status = launchStatus(launch.statusId, launch.statusName);
  if (isScheduled(launch)) {
    const ahead = now !== null && Date.parse(launch.net) > now;
    const caption = !ahead ? "" : toPrecision(launch.netPrecision) === "time" ? "발사까지" : "발사 예정";
    return { value: remaining(launch, now), caption };
  }
  if (status.lifted) {
    return { value: status.label, caption: (now !== null && formatRelative(launch.net, "DAY", now)) || "" };
  }
  return { value: formatLaunchTime(launch.net, launch.netPrecision), caption: status.label };
}
