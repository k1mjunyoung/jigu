// 발사 일정을 iCalendar(RFC 5545) 문자열로 만든다.
import { hasCalendarDate, toPrecision } from "./format-time.ts";
import { koAgency, koLocation, koRocket } from "./korean-names.ts";
import type { Launch } from "@/types/launch";

const KST_OFFSET = 9 * 60 * 60 * 1000;

const escapeText = (text: string) =>
  text.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

const stamp = (ms: number) =>
  new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const dateOnly = (ms: number) => stamp(ms).slice(0, 8);

// 한 줄은 75옥텟을 넘기지 않는다. 한글이 중간에 잘리지 않게 글자 단위로 센다.
export function foldLine(line: string): string {
  const encoder = new TextEncoder();
  let out = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 75) {
      out += "\r\n ";
      size = 1;
    }
    out += char;
    size += bytes;
  }
  return out;
}

function toEvent(launch: Launch, siteUrl: string): string[] | null {
  // 월 이하 정밀도는 날짜가 정해지지 않아 달력에 넣지 않는다.
  if (!hasCalendarDate(launch.netPrecision)) return null;
  const precision = toPrecision(launch.netPrecision);

  const net = new Date(launch.net).getTime();
  const when =
    precision === "day"
      ? [
          `DTSTART;VALUE=DATE:${dateOnly(net + KST_OFFSET)}`,
          `DTEND;VALUE=DATE:${dateOnly(net + KST_OFFSET + 86_400_000)}`,
        ]
      : [`DTSTART:${stamp(net)}`, `DTEND:${stamp(net + 3_600_000)}`];

  const url = `${siteUrl}/launch/${launch.id}`;
  const summary = `🚀 ${koRocket(launch.rocketName)} · ${launch.missionName ?? launch.name}`;
  const description = [
    koAgency(launch.providerName),
    launch.statusName,
    precision === "hour" ? "발사 시각은 시 단위까지만 정해졌습니다." : null,
    url,
  ]
    .filter(Boolean)
    .join("\n");

  return [
    "BEGIN:VEVENT",
    `UID:${launch.id}@jigu.dev`,
    `DTSTAMP:${stamp(new Date(launch.updatedAt ?? launch.syncedAt).getTime())}`,
    ...when,
    `SUMMARY:${escapeText(summary)}`,
    `LOCATION:${escapeText(
      [koLocation(launch.locationId, launch.locationName), launch.padName].filter(Boolean).join(" · "),
    )}`,
    `DESCRIPTION:${escapeText(description)}`,
    `URL:${url}`,
    "END:VEVENT",
  ];
}

export function buildCalendar(
  launches: Launch[],
  { siteUrl, name }: { siteUrl: string; name: string },
): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//jigu.dev//launch tracker//KO",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${escapeText(name)}`,
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H",
    ...launches.flatMap((launch) => toEvent(launch, siteUrl) ?? []),
    "END:VCALENDAR",
  ];
  return lines.map(foldLine).join("\r\n") + "\r\n";
}

export function calendarResponse(body: string, filename: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
