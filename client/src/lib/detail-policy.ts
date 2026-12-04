const HOUR = 60 * 60;
const DAY_MS = 24 * HOUR * 1000;

// 상세 API를 부를지와 캐시 시간(초). 호출 제한 때문에 발사가 가까운 것만 부른다.
export function detailRevalidate(net: string, now: number): number | null {
  const days = (new Date(net).getTime() - now) / DAY_MS;
  if (days < -2 || days > 7) return null;
  return Math.abs(days) <= 1 ? HOUR : 6 * HOUR;
}
