import { Launch, LaunchListResponse } from "@/types/launch";
import { unstable_cache } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_LL2_DEV_API_URL;

export const getAllLaunches = unstable_cache(
  async () => {
    const threeMonthsLater = new Date();
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);
    threeMonthsLater.setHours(0, 0, 0, 0);

    const res = await fetch(
      `${BASE_URL}/launches?limit=100&ordering=-net&net__lte=${threeMonthsLater.toISOString()}`,
    );
    const data: LaunchListResponse = await res.json();
    return data.results;
  },
  ["all-launches"],
  { revalidate: 60 * 5 },
);

export async function getLaunchById(id: string): Promise<Launch | undefined> {
  const launches = await getAllLaunches();

  return launches.find((launch) => launch.id === id);
}
