import { LaunchListResponse } from "@/types/launch";
import LaunchItem from "@/components/launch-item";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_LL2_DEV_API_URL}/launches/?search=${q}`,
  );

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
