import { HomeView } from "@/components/home/home-view";
import { getPreviousLaunches, getUpcomingLaunches } from "@/lib/api";
import type { Metadata } from "next";

// canonical은 색인할 페이지마다 적는다. 루트 레이아웃에 두면 모든 페이지가 홈을 가리킨다.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [upcoming, previous] = await Promise.all([getUpcomingLaunches(), getPreviousLaunches()]);
  return <HomeView upcoming={upcoming} previous={previous} />;
}
