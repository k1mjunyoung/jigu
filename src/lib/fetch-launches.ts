import { Launch, LaunchListResponse } from "@/types/launch";
import { unstable_cache } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_LL2_DEV_API_URL;

export const getAllLaunches = unstable_cache(
  async () => {
    const res = await fetch(`${BASE_URL}/launches?limit=100&ordering=-net`);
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
