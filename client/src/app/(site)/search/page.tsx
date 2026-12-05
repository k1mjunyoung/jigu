import { HomeLink } from "@/components/home-link";
import { LaunchList } from "@/components/launch-list";
import { Notice } from "@/components/notice";
import { getPreviousLaunches, getUpcomingLaunches } from "@/lib/api";
import { matchesQuery, readQuery } from "@/lib/search";
import type { Metadata } from "next";

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = readQuery((await searchParams).q);
  return { title: query ? `${query} 검색` : "검색" };
}

export default async function Page({ searchParams }: Props) {
  const query = readQuery((await searchParams).q);

  if (!query)
    return <Notice title="검색어를 입력해 주세요" description="발사체, 기관, 임무, 발사장 이름으로 찾을 수 있습니다." />;

  const [upcoming, previous] = await Promise.all([getUpcomingLaunches(), getPreviousLaunches()]);
  const sections = [
    { title: "예정", launches: upcoming.filter((l) => matchesQuery(l, query)) },
    { title: "지난 발사", launches: previous.filter((l) => matchesQuery(l, query)) },
  ].filter((section) => section.launches.length > 0);
  const total = sections.reduce((sum, section) => sum + section.launches.length, 0);

  if (total === 0)
    return (
      <Notice
        title={`'${query}'에 맞는 발사가 없습니다`}
        description="발사체, 기관, 임무, 발사장 이름을 영어나 한국어로 검색해 보세요."
        action={<HomeLink />}
      />
    );

  return (
    <div className="mt-6">
      <p className="text-sm break-words text-muted-foreground">
        &#39;{query}&#39; 검색 결과 {total}건
      </p>
      {sections.map(({ title, launches }) => (
        <section key={title} className="mt-8">
          <h2 className="border-b pb-2 text-base font-bold">
            {title} {launches.length}건
          </h2>
          <LaunchList launches={launches} showAgency />
        </section>
      ))}
    </div>
  );
}
