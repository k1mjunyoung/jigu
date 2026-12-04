// 발사 시각 표시. LL2의 net_precision에 따라 어디까지 믿을 수 있는지가 다르다.
export type Precision = "time" | "hour" | "day" | "month" | "quarter" | "year";

const PRECISION_BY_ABBREV: Record<string, Precision> = {
  SEC: "time",
  MIN: "time",
  HR: "hour",
  DAY: "day",
  M: "month",
  Q1: "quarter",
  Q2: "quarter",
  Q3: "quarter",
  Q4: "quarter",
  Y: "year",
};

const KST_OFFSET = 9 * 60 * 60 * 1000; // 한국은 서머타임이 없다.
const DAY = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function toPrecision(abbrev: string | null | undefined): Precision {
  return PRECISION_BY_ABBREV[abbrev ?? ""] ?? "day";
}

// 달력에 넣을 수 있을 만큼 날짜가 정해졌는지.
export function hasCalendarDate(abbrev: string | null | undefined): boolean {
  return ["time", "hour", "day"].includes(toPrecision(abbrev));
}

const pad = (n: number) => String(n).padStart(2, "0");
const kst = (ms: number) => new Date(ms + KST_OFFSET); // getUTC*로 읽는다.

export function formatLaunchTime(net: string, abbrev?: string | null): string {
  const precision = toPrecision(abbrev);
  const utc = new Date(net);

  // 월 이하의 정밀도는 시각이 아니라 달력상의 자리표시라 시간대를 옮기지 않는다.
  if (precision === "year") return `${utc.getUTCFullYear()}년 중`;
  if (precision === "quarter")
    return `${utc.getUTCFullYear()}년 ${abbrev!.slice(1)}분기 중`;
  if (precision === "month")
    return `${utc.getUTCFullYear()}년 ${utc.getUTCMonth() + 1}월 중`;

  const d = kst(utc.getTime());
  const date = `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 (${WEEKDAYS[d.getUTCDay()]})`;
  if (precision === "day") return `${date} 시각 미정`;
  if (precision === "hour") return `${date} ${pad(d.getUTCHours())}시경 KST`;
  return `${date} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} KST`;
}

// 발사 시각의 한국 날짜 "2026-12-05".
export function kstDay(net: string): string {
  return kst(Date.parse(net)).toISOString().slice(0, 10);
}

export function formatDay(day: string): string {
  const d = new Date(`${day}T00:00:00Z`);
  return `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 (${WEEKDAYS[d.getUTCDay()]})`;
}

// 날짜별 목록의 시각 칸. 날짜가 정해지지 않았으면 비운다.
export function formatClock(net: string, abbrev?: string | null): string {
  const precision = toPrecision(abbrev);
  const d = kst(Date.parse(net));
  if (precision === "time") return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
  if (precision === "hour") return `${pad(d.getUTCHours())}시경`;
  return precision === "day" ? "미정" : "";
}

// 한국 시간 0시부터 6시 전까지. 시각을 모르면 새벽이라고 말하지 않는다.
export function isDawnInKorea(net: string, abbrev?: string | null): boolean {
  const precision = toPrecision(abbrev);
  if (precision !== "time" && precision !== "hour") return false;
  return kst(new Date(net).getTime()).getUTCHours() < 6;
}

export function formatRelative(
  net: string,
  abbrev: string | null | undefined,
  now: number,
): string | null {
  const precision = toPrecision(abbrev);
  if (precision === "month" || precision === "quarter" || precision === "year")
    return null;

  const target = new Date(net).getTime();
  const diff = target - now;
  const suffix = diff >= 0 ? "뒤" : "전";
  const abs = Math.abs(diff);

  if (precision !== "day") {
    if (precision === "time" && abs < 60 * 60 * 1000)
      return `${Math.max(1, Math.floor(abs / 60000))}분 ${suffix}`;
    if (abs < DAY)
      return `${Math.max(1, Math.floor(abs / 3600000))}시간 ${suffix}`;
  }

  // 하루 이상은 한국 달력의 날짜 차이로 센다.
  const days =
    Math.floor((target + KST_OFFSET) / DAY) -
    Math.floor((now + KST_OFFSET) / DAY);
  if (days === 0) return "오늘";
  if (days === 1) return "내일";
  if (days === -1) return "어제";
  return days > 0 ? `${days}일 뒤` : `${-days}일 전`;
}

// 남거나 지난 시간. 하루가 넘으면 일 수를 앞에 붙인다.
export function formatDuration(ms: number): string {
  const s = Math.floor(Math.abs(ms) / 1000);
  const days = Math.floor(s / 86400);
  const hms = [Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map(pad)
    .join(":");
  return days > 0 ? `${days}일 ${hms}` : hms;
}

export function formatCountdown(ms: number): string {
  return `T${ms >= 0 ? "-" : "+"}${formatDuration(ms)}`;
}

// ISO 8601 duration("-PT38M")을 "T-00:38:00" 형태로 바꾼다. 모르는 형식은 원문.
export function formatTimelineOffset(duration: string): string {
  const m = duration.match(
    /^(-)?P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)(?:\.\d+)?S)?)?$/,
  );
  if (!m) return duration;
  const [, minus, d = "0", h = "0", min = "0", s = "0"] = m;
  const hms = [Number(d) * 24 + Number(h), Number(min), Number(s)]
    .map(pad)
    .join(":");
  return `T${minus ? "-" : "+"}${hms}`;
}
