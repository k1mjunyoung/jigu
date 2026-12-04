import { siteConfig } from "@/config/site";
import { getLaunchById } from "@/lib/fetch-launches";
import { buildCalendar, calendarResponse } from "@/lib/ics";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const launch = await getLaunchById(id);
  if (!launch) return new Response("Not found", { status: 404 });

  const body = buildCalendar([launch], {
    siteUrl: siteConfig.url,
    name: launch.name,
  });
  return calendarResponse(body, "launch.ics");
}
