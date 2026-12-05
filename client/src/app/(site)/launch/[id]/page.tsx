import { Comments } from "@/components/comments";
import { DetailHero } from "@/components/detail-hero";
import { ExpandableText } from "@/components/expandable-text";
import { LaunchTimeline } from "@/components/launch-timeline";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { getLaunch } from "@/lib/api";
import { koAgency, koLocation, koRocket } from "@/lib/korean-names";
import { youtubeId } from "@/lib/videos";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 60;

const ROW = "grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3 border-b py-3 text-sm";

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
  const images = launch.imageUrl ? [launch.imageUrl] : [];

  return {
    title: launch.name,
    description,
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

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const launch = await getLaunch(id);
  if (!launch) notFound();

  const {
    details: { videos, links: infoLinks, timeline },
    ...summary
  } = launch;
  const { rocketName, padName, missionDescription, missionOrbit } = summary;

  const embedId = videos.map((v) => youtubeId(v.url)).find((v) => v !== null) ?? null;
  const isLive = summary.webcastLive || videos.some((v) => v.live);
  const watchHref = embedId ? "#video" : videos[0]?.url;
  const watch = watchHref ? { href: watchHref, label: isLive ? "생중계 보기" : "영상 보기" } : null;
  const links = [
    ...videos.map((v) => ({
      url: v.url,
      label: v.title || v.source || v.url,
      kind: v.live ? "생중계" : "영상",
      by: v.publisher || v.source,
    })),
    ...infoLinks.map((i) => ({
      url: i.url,
      label: i.title || i.source || i.url,
      kind: "정보",
      by: i.source,
    })),
  ];
  const facts = [
    { label: "로켓", value: koRocket(rocketName), original: rocketName },
    { label: "기관", value: koAgency(summary.providerName), original: null },
    { label: "발사장", value: koLocation(summary.locationId, summary.locationName), original: null },
    ...(padName ? [{ label: "발사대", value: padName, original: null }] : []),
  ];

  return (
    <div className="flex flex-col gap-8">
      <DetailHero launch={{ ...summary, webcastLive: isLive }} watch={watch} />

      {embedId && (
        <Section id="video" title="영상">
          <div className="mt-3 aspect-video w-full overflow-hidden bg-muted">
            <iframe
              src={`https://www.youtube.com/embed/${embedId}${isLive ? "?autoplay=1" : ""}`}
              title="발사 영상"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </Section>
      )}

      {(missionDescription || missionOrbit) && (
        <Section title="임무">
          <div className="flex flex-col items-start gap-3 pt-3">
            {missionOrbit && <Badge variant="outline">{missionOrbit}</Badge>}
            {missionDescription && (
              <div className="w-full text-sm text-muted-foreground">
                <ExpandableText text={missionDescription} />
              </div>
            )}
          </div>
        </Section>
      )}

      <Section title="발사 정보">
        <dl>
          {facts.map((fact) => (
            <div key={fact.label} className={ROW}>
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="break-words">
                {fact.value}
                {fact.original && fact.original !== fact.value && (
                  <span className="ml-2 text-muted-foreground">{fact.original}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {links.length > 0 && (
        <Section title="라이브와 관련 링크">
          <ul>
            {links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ROW} outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring`}
                >
                  <span className="text-muted-foreground">{link.kind}</span>
                  <span className="min-w-0 break-words">
                    <span className="block">{link.label}</span>
                    {link.by && <span className="block text-xs text-muted-foreground">{link.by}</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {timeline.length > 0 && <LaunchTimeline events={timeline} open={isLive} />}

      <Comments launchId={id} />
    </div>
  );
}
