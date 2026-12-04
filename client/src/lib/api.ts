import type { Launch, LaunchDetail } from "@/types/launch";

// 발사 데이터는 우리 서버에서만 읽는다. LL2는 서버가 호출한다.
export const API_URL = process.env.JIGU_API_URL ?? "http://localhost:8080";

const request = (path: string) =>
  fetch(`${API_URL}${path}`, { next: { revalidate: 60 } });

async function list(type: "upcoming" | "previous", size: number) {
  const res = await request(`/api/launches?type=${type}&size=${size}`);
  if (!res.ok) throw new Error(`launch list request failed: ${res.status}`);
  return (await res.json()) as Launch[];
}

// 가까운 발사부터.
export const getUpcomingLaunches = (size = 100) => list("upcoming", size);

// 최근 발사부터.
export const getPreviousLaunches = (size = 100) => list("previous", size);

// 예정과 지난 발사를 합쳐 늦은 시각부터.
export async function getAllLaunches(): Promise<Launch[]> {
  const [upcoming, previous] = await Promise.all([
    getUpcomingLaunches(),
    getPreviousLaunches(),
  ]);
  return [...upcoming, ...previous].sort((a, b) => b.net.localeCompare(a.net));
}

export async function getLaunch(id: string): Promise<LaunchDetail | null> {
  const res = await request(`/api/launches/${encodeURIComponent(id)}`);
  // 400은 서버가 받아들이지 않는 id다. 없는 발사와 같다.
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`launch request failed: ${res.status} ${id}`);
  return (await res.json()) as LaunchDetail;
}
