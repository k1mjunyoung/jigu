import LaunchItem from "@/components/launch-item";
import { getAllLaunches } from "@/lib/fetch-launches";

export default async function Home() {
  const launches = await getAllLaunches();
  const now = new Date().toISOString();

  const upcomingLaunches = launches
    .filter((launch) => launch.net >= now)
    .sort((a, b) => a.net.localeCompare(b.net))
    .slice(0, 5);

  const previousLaunches = launches
    .filter((launch) => launch.net < now)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-32 mt-8">
      <section>
        <h1 className="text-3xl font-extrabold mb-0">UPCOMING LAUNCHES</h1>
        <div>
          {upcomingLaunches.map((launch) => (
            <LaunchItem key={launch.id} {...launch} />
          ))}
        </div>
      </section>
      <section>
        <h1 className="text-3xl font-extrabold mb-0">COMPLETED LAUNCHES</h1>
        <div>
          {previousLaunches.map((launch) => (
            <LaunchItem key={launch.id} {...launch} />
          ))}
        </div>
      </section>
    </div>
  );
}
