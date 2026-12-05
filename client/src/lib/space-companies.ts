// 홈에 시세를 보여주는 우주 기업. TradingView 위젯에 시세가 나오는 곳만 담는다.
// 각 묶음의 순서는 2026-12-04 종가 시가총액(stockanalysis.com)이 큰 순서다.
import { hasCalendarDate } from "./format-time.ts";
import { launchStatus } from "./launch-status.ts";
import { pickNextLaunch } from "./launch-view.ts";
import type { Launch } from "@/types/launch";

export interface SpaceCompany {
  name: string;
  symbol: `${"NASDAQ" | "NYSE"}:${string}`; // public/tradingview-quote.html이 받는 모양
}

// 발사 목록에 있는 기업. providerName은 서버가 주는 기관 이름이다.
export const LAUNCH_COMPANIES: (SpaceCompany & { providerName: string })[] = [
  { name: "스페이스X", symbol: "NASDAQ:SPCX", providerName: "SpaceX" },
  { name: "로켓 랩", symbol: "NASDAQ:RKLB", providerName: "Rocket Lab" },
  { name: "파이어플라이", symbol: "NASDAQ:FLY", providerName: "Firefly Aerospace" },
];

export const OTHER_COMPANIES: (SpaceCompany & { business: string })[] = [
  { name: "AST 스페이스모바일", symbol: "NASDAQ:ASTS", business: "위성 통신" },
  { name: "플래닛 랩스", symbol: "NYSE:PL", business: "지구 관측 위성" },
  { name: "인튜이티브 머신스", symbol: "NASDAQ:LUNR", business: "달 착륙선" },
  { name: "레드와이어", symbol: "NYSE:RDW", business: "우주 장비와 부품" },
];

// 한 기관의 다음 발사(날짜가 정해지고 아직 떠나지 않은 것)와 가장 최근에 떠난 발사.
export function companyLaunches(providerName: string, upcoming: Launch[], previous: Launch[], now: number | null) {
  const mine = (launches: Launch[]) => launches.filter((launch) => launch.providerName === providerName);
  const ahead = pickNextLaunch(mine(upcoming), now);
  const next = ahead && hasCalendarDate(ahead.netPrecision) ? ahead : null;
  const last =
    [...mine(upcoming), ...mine(previous)]
      .filter((launch) => launchStatus(launch.statusId, launch.statusName).lifted)
      .sort((a, b) => b.net.localeCompare(a.net))[0] ?? null;
  return { next, last };
}
