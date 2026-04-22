import SearchableLayout from "@/components/searchable-layout";
import { ReactNode } from "react";
import BookItem from "@/components/book-item";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import fetchLaunches from "@/lib/fetch-launches";
import LaunchItem from "@/components/launch-item";
import Head from "next/head";

export const getServerSideProps = async (
  context: GetServerSidePropsContext,
) => {
  const q = context.query.q;
  const launches = await fetchLaunches(q as string);

  return {
    props: { launches, q },
  };
};

export default function Page({
  launches,
  q,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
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
      {launches?.results.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}

Page.getLayout = (page: ReactNode) => {
  return <SearchableLayout>{page}</SearchableLayout>;
};
