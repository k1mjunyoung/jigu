import { Launch } from "@/types/launch";
import { LL2_API_URL } from "@/lib/ll2";

// 영상, 타임라인, 링크는 상세 응답에만 있다. 실패하면 null을 돌려준다.
export default async function fetchLaunch(
  id: string,
  revalidate: number,
): Promise<Launch | null> {
  const url = `${LL2_API_URL}/launches/${id}/?format=json&mode=detailed`;

  try {
    const response = await fetch(url, { next: { revalidate } });
    if (!response.ok) {
      console.warn(`LL2 launch detail request failed: ${response.status} ${id}`);
      return null;
    }
    return (await response.json()) as Launch;
  } catch (error) {
    console.warn(error);
    return null;
  }
}
