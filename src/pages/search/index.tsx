import SearchableLayout from "@/components/searchable-layout";
import { ReactNode } from "react";
import { InferGetStaticPropsType } from "next";
import fetchLaunches from "@/lib/fetch-launches";
import LaunchItem from "@/components/launch-item";
import Head from "next/head";
import { useRouter } from "next/router";
import { calcRevalidate } from "@/lib/calc-revalidate";

export const getStaticProps = async () => {
  const launches = await fetchLaunches();

  return {
    props: { launches },
    revalidate: calcRevalidate(),
  };
};

export default function Page({
  launches,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const router = useRouter();
  const q = (router.query.q as string) ?? "";

  const filtered = launches?.results.filter((launch) =>
    launch.name.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      <Head>
        <title>런치드 LAUNCHED | 검색 {q}</title>
        <meta property="og:image" content="/thumbnail.png" />
        <meta property="og:title" content={`런치드 LAUNCHED | 검색 ${q}`} />
        <meta
          property="og:description"
          content="스페이스X, 로켓랩 등 전세계 우주 로켓 발사 스케줄을 확인하세요"
        />
      </Head>
      {filtered?.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}

Page.getLayout = (page: ReactNode) => {
  return <SearchableLayout>{page}</SearchableLayout>;
};
