import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllLaunches, getLaunchById } from "@/lib/fetch-launches";

export const revalidate = 60 * 5;

export async function generateStaticParams() {
  const launches = await getAllLaunches();

  return launches.map((launch) => ({
    id: launch.id,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const launch = await getLaunchById(id);
  if (!launch) return <div>Not found</div>;

  const {
    name,
    status,
    net,
    rocket,
    launch_service_provider,
    mission,
    pad,
    image,
  } = launch;

  const formattedDate = new Date(net).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="flex flex-col gap-4">
      {/* Hero */}
      <div
        className="relative flex justify-center p-5 min-h-[200px]
  bg-[#111] bg-center bg-no-repeat bg-cover before:absolute
  before:inset-0 before:bg-black/60 before:content-['']"
        style={{
          backgroundImage: image ? `url('${image.image_url}')` : "none",
        }}
      >
        {image ? (
          <img
            src={image.image_url}
            alt={name}
            className="z-10
  max-h-[350px] object-contain"
          />
        ) : (
          <div
            className="text-[60px] flex items-center
  justify-center"
          >
            🚀
          </div>
        )}
      </div>

      {/* 타이틀 */}
      <div className="flex flex-col gap-2">
        <StatusBadge status={status} />
        <h1 className="text-xl font-bold">{name}</h1>
      </div>

      {/* 발사 정보 */}
      <Card>
        <CardContent className="flex flex-col gap-3 pt-6 text-sm">
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              발사 예정
            </span>
            <span>{formattedDate}</span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              로켓
            </span>
            <span>{rocket.configuration.name}</span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              기관
            </span>
            <span>{launch_service_provider.name}</span>
          </div>
          <div className="flex gap-3">
            <span
              className="text-muted-foreground min-w-[60px]
  shrink-0"
            >
              발사장
            </span>
            <span>
              {pad.name} · {pad.location.name}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* 미션 */}
      {mission && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{mission.name}</CardTitle>
            {mission.orbit && (
              <Badge variant="outline">{mission.orbit.name}</Badge>
            )}
          </CardHeader>
          {mission.description && (
            <CardContent
              className="text-sm text-muted-foreground
  leading-relaxed whitespace-pre-line"
            >
              {mission.description}
            </CardContent>
          )}
        </Card>
      )}
    </div>
  );
}
