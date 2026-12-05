import { HomeView } from "@/components/home/home-view";
import { getPreviousLaunches, getUpcomingLaunches } from "@/lib/api";

export default async function Home() {
  const [upcoming, previous] = await Promise.all([getUpcomingLaunches(), getPreviousLaunches()]);
  return <HomeView upcoming={upcoming} previous={previous} />;
}
