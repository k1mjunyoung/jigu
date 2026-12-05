import { LaunchDetailView } from "@/components/launch/launch-detail-view";
import { siteConfig } from "@/config/site";
import { getLaunch, getPreviousLaunches, getUpcomingLaunches } from "@/lib/api";
import { koAgency, koRocket } from "@/lib/korean-names";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Launch } from "@/types/launch";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const launch = await getLaunch(id);

  if (!launch) return { title: "발사 정보를 찾을 수 없습니다" };

  const description =
    launch.missionDescription?.slice(0, 160) ??
    `${koRocket(launch.rocketName)} 발사 — ${koAgency(launch.providerName)}`;
  const images = launch.imageUrl ? [launch.imageUrl] : [siteConfig.shareImage];

  return {
    title: launch.name,
    description,
    alternates: { canonical: `/launch/${launch.id}` },
    openGraph: { title: launch.name, description, images },
    twitter: {
      card: "summary_large_image",
      title: launch.name,
      description,
      images,
    },
  };
}

// 발사 페이지는 빌드 때 만들지 않고 첫 방문 때 만들어 캐시한다.
export async function generateStaticParams() {
  return [];
}

// 옆 패널의 목록을 받지 못해도 발사 상세는 보여준다.
const optional = (list: Promise<Launch[]>) =>
  list.catch((error) => {
    console.warn(error);
    return [];
  });

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [launch, upcoming, previous] = await Promise.all([
    getLaunch(id),
    optional(getUpcomingLaunches()),
    optional(getPreviousLaunches()),
  ]);
  if (!launch) notFound();

  return <LaunchDetailView key={launch.id} launch={launch} upcoming={upcoming} previous={previous} />;
}
