// 홈의 표와 옆 패널이 무엇을 보여줄지 정한다. now가 null이면 현재 시각을 모르는 서버 렌더다.
import { formatLaunchTime, formatRelative, hasCalendarDate, toPrecision } from "./format-time.ts";
import { countdownText, isScheduled } from "./launch-view.ts";
import type { Launch } from "@/types/launch";

const DAY = 24 * 60 * 60 * 1000;

export type AgencyKey = "all" | "spacex" | "rocketlab" | "china" | "other";
export type Period = "all" | "week" | "month";

export interface Filter {
  agency: AgencyKey;
  period: Period;
  hideUndated: boolean;
}

export const DEFAULT_FILTER: Filter = { agency: "all", period: "all", hideUndated: true };

const PERIOD_DAYS: Record<Period, number | null> = { all: null, week: 7, month: 30 };

export function agencyKey(launch: Pick<Launch, "providerName" | "providerCountryCode">): AgencyKey {
  if (launch.providerName === "SpaceX") return "spacex";
  if (launch.providerName === "Rocket Lab") return "rocketlab";
  if (launch.providerCountryCode === "CN") return "china";
  return "other";
}

// 앞으로 days일 안의 발사. 시각이 지난 지 하루가 안 된 것도 넣는다.
function isWithin(launch: Launch, now: number, days: number) {
  if (!hasCalendarDate(launch.netPrecision)) return false;
  const left = Date.parse(launch.net) - now;
  return left > -DAY && left < days * DAY;
}

export function filterLaunches(launches: Launch[], filter: Filter, now: number | null): Launch[] {
  const days = PERIOD_DAYS[filter.period];
  return launches.filter(
    (launch) =>
      (filter.agency === "all" || agencyKey(launch) === filter.agency) &&
      (!filter.hideUndated || hasCalendarDate(launch.netPrecision)) &&
      (days === null || (now !== null && isWithin(launch, now, days))),
  );
}

// 좁은 칸에 넣는 발사 시각. 올해라면 연도를 뺀다.
export function shortTime(launch: Launch, now: number | null): string {
  const full = formatLaunchTime(launch.net, launch.netPrecision).replace(" KST", "").replace(" 시각 미정", "");
  return now === null ? full : full.replace(`${new Date(now).getFullYear()}년 `, "");
}

export function remaining(launch: Launch, now: number | null): string {
  if (now === null) return "";
  if (!hasCalendarDate(launch.netPrecision)) return "미정";
  if (isScheduled(launch)) return countdownText(launch, now);
  const precision = toPrecision(launch.netPrecision) === "time" ? "DAY" : launch.netPrecision;
  return formatRelative(launch.net, precision, now) ?? "";
}

export interface Agency {
  id: number;
  sample: Launch;
  upcoming: number;
  recent: number;
}

// 예정이 많은 기관부터.
export function agencies(upcoming: Launch[], previous: Launch[]): Agency[] {
  const found = new Map<number, Agency>();
  const count = (launch: Launch, key: "upcoming" | "recent") => {
    if (launch.providerId === null) return;
    const agency = found.get(launch.providerId) ?? { id: launch.providerId, sample: launch, upcoming: 0, recent: 0 };
    agency[key] += 1;
    found.set(launch.providerId, agency);
  };
  upcoming.forEach((launch) => count(launch, "upcoming"));
  previous.forEach((launch) => count(launch, "recent"));
  return [...found.values()].sort((a, b) => b.upcoming - a.upcoming || b.recent - a.recent);
}
