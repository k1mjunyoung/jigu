import LaunchItem from "@/components/launch-item";
import { getAllLaunches } from "@/lib/api";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  if (!q) return <div>검색어가 없습니다.</div>;

  const launches = await getAllLaunches();

  const query = q.toLowerCase();
  const results = launches.filter((launch) =>
    [
      launch.name,
      launch.rocketName,
      launch.providerName,
      launch.missionName,
      // 한국어 이름으로도 찾을 수 있게 한다.
      launch.rocketName && koRocket(launch.rocketName),
      launch.providerName && koAgency(launch.providerName),
      launch.locationName && koLocation(launch.locationId, launch.locationName),
    ].some((value) => value?.toLowerCase().includes(query)),
  );

  if (results.length === 0) return <div>No result</div>;

  return (
    <div>
      {results.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}
