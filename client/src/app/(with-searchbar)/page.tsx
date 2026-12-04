import LaunchItem from "@/components/launch-item";
import { siteConfig } from "@/config/site";
import { getAllLaunches } from "@/lib/fetch-launches";

export default async function Home() {
  const launches = await getAllLaunches();
  const COMPLETED_STATUS_IDS = new Set([3, 4, 7]);

  const upcomingLaunches = launches
    .filter((launch) => !COMPLETED_STATUS_IDS.has(launch.status.id))
    .sort((a, b) => a.net.localeCompare(b.net))
    .slice(0, 5);

  const previousLaunches = launches
    .filter((launch) => COMPLETED_STATUS_IDS.has(launch.status.id))
    .slice(0, 10);

  return (
    <div className="flex flex-col gap-32 mt-8">
      <section>
        <h1 className="text-3xl font-black mb-0 flex items-center">
          <span className="relative flex h-4 w-4 mr-1">
            <span
              className="animate-ping absolute inline-flex h-full
  w-full rounded-full bg-green-500 opacity-75"
            />
            <span
              className="relative inline-flex h-4 w-4 rounded-full
   bg-green-500"
            />
          </span>
          UPCOMING LAUNCHES
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          <a
            href={`${siteConfig.url.replace(/^https?:/, "webcal:")}/calendar.ics`}
            className="underline underline-offset-4"
          >
            캘린더 구독
          </a>
          <a href="/calendar.ics" className="underline underline-offset-4 ml-3">
            ICS 내려받기
          </a>
        </p>
        <div>
          {upcomingLaunches.map((launch) => (
            <LaunchItem key={launch.id} {...launch} />
          ))}
        </div>
      </section>
      <section>
        <h1 className="text-3xl font-black mb-0">COMPLETED LAUNCHES</h1>
        <div>
          {previousLaunches.map((launch) => (
            <LaunchItem key={launch.id} {...launch} />
          ))}
        </div>
      </section>
    </div>
  );
}
