import SearchableLayout from "@/components/searchable-layout";
import style from "./index.module.css";
import { ReactNode } from "react";
import { InferGetStaticPropsType } from "next";
import LaunchItem from "@/components/launch-item";
import fetchUpcomingLaunches from "@/lib/fetch-upcoming-launches";
import fetchPreviousLaunches from "@/lib/fetch-previous-launches";
import Head from "next/head";
import { calcRevalidate } from "@/lib/calc-revalidate";

export const getStaticProps = async () => {
  // 동시에 병렬 처리
  const [upcomingLaunches, previousLaunches] = await Promise.all([
    fetchUpcomingLaunches(),
    fetchPreviousLaunches(),
  ]);

  console.log("revalidate", calcRevalidate());

  return {
    props: {
      upcomingLaunches,
      previousLaunches,
    },
    revalidate: calcRevalidate(),
  };
};

export default function Home({
  upcomingLaunches,
  previousLaunches,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>런치드 LAUNCHED</title>
        <meta property="og:image" content="/thumbnail.png" />
        <meta property="og:title" content="런치드 LAUNCHED" />
        <meta
          property="og:description"
          content="스페이스X, 로켓랩 등 전세계 우주 로켓 발사 스케줄을 확인하세요"
        />
      </Head>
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
    </>
  );
}

Home.getLayout = (page: ReactNode) => {
  return <SearchableLayout>{page}</SearchableLayout>;
};
