import SearchableLayout from "@/components/searchable-layout";
import style from "./index.module.css";
import { ReactNode } from "react";
import { InferGetServerSidePropsType, InferGetStaticPropsType } from "next";
import LaunchItem from "@/components/launch-item";
import fetchUpcomingLaunches from "@/lib/fetch-upcoming-launches";
import fetchPreviousLaunches from "@/lib/fetch-previous-launches";

export const getStaticProps = async () => {
  // const upcomingLaunches = await fetchLaunches();
  // const previousLaunches = await fetchPreviousLaunches();

  console.log("/index");

  // 동시에 병렬 처리
  const [upcomingLaunches, previousLaunches] = await Promise.all([
    fetchUpcomingLaunches(),
    fetchPreviousLaunches(),
  ]);

  return {
    props: {
      upcomingLaunches: upcomingLaunches,
      previousLaunches: previousLaunches,
    },
  };
};

export default function Home({
  upcomingLaunches,
  previousLaunches,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <div className={style.container}>
      <section>
        <h3>Upcoming Launches</h3>
        {upcomingLaunches?.results.map((launch) => (
          <LaunchItem key={launch.id} {...launch} />
        ))}
      </section>
      <section>
        <h3>Previous Launches</h3>
        {previousLaunches?.results.map((launch) => (
          <LaunchItem key={launch.id} {...launch} />
        ))}
      </section>
    </div>
  );
}

Home.getLayout = (page: ReactNode) => {
  return <SearchableLayout>{page}</SearchableLayout>;
};
