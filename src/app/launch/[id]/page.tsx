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
    <div className="flex flex-col gap-3">
      <div
        className="relative flex justify-center p-5 min-h-[200px] bg-[#111] bg-center bg-no-repeat bg-cover before:absolute before:inset-0 before:bg-black/60 before:content-['']"
        style={{
          backgroundImage: image ? `url('${image.image_url}')` : "none",
        }}
      >
        {image ? (
          <img
            src={image.image_url}
            alt={name}
            className="z-10 max-h-[350px] object-contain"
          />
        ) : (
          <div className="text-[60px] flex items-center justify-center">🚀</div>
        )}
      </div>

      <div className="text-lg font-bold">{name}</div>
      <div className="inline-block w-fit text-[13px] text-white bg-[#4a90e2] px-[10px] py-[2px] rounded-full">
        {status.name}
      </div>

      <div className="flex flex-col gap-2 bg-muted p-[15px] rounded-lg">
        <div className="flex gap-3 text-sm">
          <span className="text-muted-foreground min-w-[60px] shrink-0">
            발사 예정
          </span>
          <span>{formattedDate}</span>
        </div>
        <div className="flex gap-3 text-sm">
          <span className="text-muted-foreground min-w-[60px] shrink-0">
            로켓
          </span>
          <span>{rocket.configuration.name}</span>
        </div>
        <div className="flex gap-3 text-sm">
          <span className="text-muted-foreground min-w-[60px] shrink-0">
            기관
          </span>
          <span>{launch_service_provider.name}</span>
        </div>
        <div className="flex gap-3 text-sm">
          <span className="text-muted-foreground min-w-[60px] shrink-0">
            발사장
          </span>
          <span>
            {pad.name} · {pad.location.name}
          </span>
        </div>
      </div>

      {mission && (
        <div className="flex flex-col gap-[6px] bg-muted p-[15px] rounded-lg">
          <div className="font-bold text-[15px]">{mission.name}</div>
          {mission.orbit && (
            <div className="text-[13px] text-[#4a90e2]">
              {mission.orbit.name}
            </div>
          )}
          {mission.description && (
            <div className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
              {mission.description}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
