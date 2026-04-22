import SearchableLayout from "@/components/searchable-layout";
import { ReactNode } from "react";
import BookItem from "@/components/book-item";
import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import fetchLaunches from "@/lib/fetch-launches";
import LaunchItem from "@/components/launch-item";

export const getServerSideProps = async (
  context: GetServerSidePropsContext,
) => {
  const q = context.query.q;
  const launches = await fetchLaunches(q as string);

  return {
    props: { launches },
  };
};

export default function Page({
  launches,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <div>
      {launches?.results.map((launch) => (
        <LaunchItem key={launch.id} {...launch} />
      ))}
    </div>
  );
}

Page.getLayout = (page: ReactNode) => {
  return <SearchableLayout>{page}</SearchableLayout>;
};
