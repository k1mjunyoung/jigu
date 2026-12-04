import { Launch, LaunchListResponse } from "@/types/launch";
import { unstable_cache } from "next/cache";
import { LL2_API_URL } from "@/lib/ll2";

export const getAllLaunches = unstable_cache(
  async () => {
    const threeMonthsLater = new Date();
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);
    threeMonthsLater.setHours(0, 0, 0, 0);

    const res = await fetch(
      `${LL2_API_URL}/launches?limit=100&ordering=-net&net__lte=${threeMonthsLater.toISOString()}`,
    );
    if (!res.ok) {
      // 실패 응답(호출 제한 등)은 캐시하지 않는다.
      throw new Error(`LL2 launch list request failed: ${res.status}`);
    }
    const data: LaunchListResponse = await res.json();
    return data.results;
  },
  ["all-launches"],
  // 시간당 15회 제한 중 목록에 6회만 쓴다.
  { revalidate: 60 * 10 },
);

export async function getLaunchById(id: string): Promise<Launch | undefined> {
  const launches = await getAllLaunches();

  return launches.find((launch) => launch.id === id);
}
