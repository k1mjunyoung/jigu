import { siteConfig } from "@/config/site";
import { getAllLaunches } from "@/lib/fetch-launches";
import { buildCalendar, calendarResponse } from "@/lib/ics";

export const revalidate = 300;

// 지난 하루부터의 발사를 담는 구독용 캘린더.
export async function GET() {
  const since = Date.now() - 86_400_000;
  const launches = (await getAllLaunches()).filter(
    (launch) => new Date(launch.net).getTime() >= since,
  );
  const body = buildCalendar(launches, {
    siteUrl: siteConfig.url,
    name: `${siteConfig.name} 로켓 발사 일정`,
  });
  return calendarResponse(body, "jigu-launches.ics");
}
