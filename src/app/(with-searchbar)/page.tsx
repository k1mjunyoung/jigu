import { LaunchListResponse } from "@/types/launch";
import LaunchItem from "@/components/launch-item";

const now = new Date();
now.setMinutes(0, 0, 0);
const oClock = now.toISOString();

async function UpcomingLaunches({ time }: { time: string }) {
  const url = `${process.env.NEXT_PUBLIC_LL2_DEV_API_URL}/launches/upcoming?limit=5&ordering=net&net__gte=${time}`;
  const response = await fetch(url, { next: { revalidate: 60 * 60 } });
  if (!response.ok) return <div>오류발생</div>;

  const launches = (await response.json()) as LaunchListResponse;

  return (
    <div>
      {launches.results.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}

async function PreviousLaunches({ time }: { time: string }) {
  const url = `${process.env.NEXT_PUBLIC_LL2_DEV_API_URL}/launches/previous?limit=5&ordering=-net&net__lte=${time}`;
  const response = await fetch(url, { next: { revalidate: 60 * 60 } });
  if (!response.ok) return <div>오류발생</div>;

  const launches = (await response.json()) as LaunchListResponse;

  return (
    <div>
      {launches.results.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}

export default async function Home() {
  return (
    <div className="flex flex-col gap-32 mt-8">
      <section>
        <h1 className="text-3xl font-bold mb-0">UPCOMING LAUNCHES</h1>
        <UpcomingLaunches time={oClock} />
      </section>
      <section>
        <h1 className="text-3xl font-bold mb-0">PREVIOUS LAUNCHES</h1>
        <PreviousLaunches time={oClock} />
      </section>
    </div>
  );
}
