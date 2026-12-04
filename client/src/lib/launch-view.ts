// 홈 화면에 무엇을 어떤 순서로 보여줄지 정한다. now가 null이면 현재 시각을 모르는 서버 렌더다.
import { formatCountdown, formatDuration, formatRelative, hasCalendarDate, kstDay, toPrecision } from "./format-time.ts";
import { launchStatus } from "./launch-status.ts";
import type { Launch } from "@/types/launch";

const DAY = 24 * 60 * 60 * 1000;

type Scheduled = Pick<Launch, "net" | "netPrecision" | "statusId" | "statusName">;

// 아직 떠나지 않았고, 시각까지 아는 발사라면 그 시각이 지나지 않았다.
function isAhead(launch: Scheduled, now: number | null): boolean {
  if (launchStatus(launch.statusId, launch.statusName).lifted) return false;
  const precision = toPrecision(launch.netPrecision);
  if (precision !== "time" && precision !== "hour") return true;
  return now === null || Date.parse(launch.net) > now;
}

// 결과가 아직 없고 날짜가 정해진 발사만 카운트다운과 캘린더 추가를 보여준다.
export function isScheduled(launch: Scheduled): boolean {
  return !launchStatus(launch.statusId, launch.statusName).completed && hasCalendarDate(launch.netPrecision);
}

// 분 단위까지 확정된 발사만 초 단위로 센다. 시각이 지났으면 "T+"로 지난 시간을 보여준다.
export function countdownText(launch: Scheduled, now: number): string {
  if (toPrecision(launch.netPrecision) !== "time")
    return formatRelative(launch.net, launch.netPrecision, now) ?? "";
  const left = Date.parse(launch.net) - now;
  return left >= 0 ? formatDuration(left) : formatCountdown(left);
}

// 가까운 순서의 목록에서 크게 보여줄 발사를 고른다. 날짜가 정해진 발사를 먼저 고른다.
export function pickNextLaunch<T extends Scheduled>(upcoming: T[], now: number | null): T | null {
  const ahead = upcoming.filter((launch) => isAhead(launch, now));
  return ahead.find((launch) => hasCalendarDate(launch.netPrecision)) ?? ahead[0] ?? null;
}

export interface DayGroup<T> {
  day: string | null; // 한국 날짜 "2026-12-05". 날짜가 정해지지 않았으면 null.
  launches: T[];
}

// 받은 순서를 지키면서 날짜별로 묶는다. 날짜 미정 묶음은 항상 마지막이다.
export function groupByDay<T extends Scheduled>(launches: T[]): DayGroup<T>[] {
  const days = new Map<string, T[]>();
  const undated: T[] = [];
  for (const launch of launches) {
    if (!hasCalendarDate(launch.netPrecision)) {
      undated.push(launch);
      continue;
    }
    const day = kstDay(launch.net);
    days.set(day, [...(days.get(day) ?? []), launch]);
  }
  const groups: DayGroup<T>[] = [...days].map(([day, list]) => ({ day, launches: list }));
  return undated.length ? [...groups, { day: null, launches: undated }] : groups;
}

// 탑재체 분리 직후의 하루는 "방금 발사"라고 알려준다.
export function rowStatusLabel(launch: Scheduled, now: number | null): string {
  if (launch.statusId === 9 && now !== null && now - Date.parse(launch.net) < DAY) return "방금 발사";
  return launchStatus(launch.statusId, launch.statusName).label;
}
