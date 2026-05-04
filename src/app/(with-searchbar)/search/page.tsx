import LaunchItem from "@/components/launch-item";
import { getAllLaunches } from "@/lib/fetch-launches";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  if (!q) return <div>검색어가 없습니다.</div>;

  const launches = await getAllLaunches();

  const results = launches.filter((launch) => {
    const query = q.toLowerCase();
    return (
      launch.name.toLowerCase().includes(query) ||
      launch.rocket.configuration.name.toLowerCase().includes(query) ||
      launch.launch_service_provider.name.toLowerCase().includes(query) ||
      launch.mission?.name?.toLowerCase().includes(query)
    );
  });

  if (results.length === 0) return <div>No result</div>;

  return (
    <div>
      {results.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}
