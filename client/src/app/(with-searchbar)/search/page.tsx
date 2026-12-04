import LaunchItem from "@/components/launch-item";
import { getAllLaunches } from "@/lib/fetch-launches";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";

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
      launch.mission?.name?.toLowerCase().includes(query) ||
      // 한국어 이름으로도 찾을 수 있게 한다.
      [
        koRocket(launch.rocket.configuration.name),
        koAgency(launch.launch_service_provider.name),
        koLocation(launch.pad.location),
      ].some((name) => name.toLowerCase().includes(query))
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
