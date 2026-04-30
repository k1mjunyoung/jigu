import { Launch } from "@/types/launch";
import Link from "next/link";

export default function LaunchItem({
  id,
  name,
  status,
  net,
  rocket,
  launch_service_provider,
  image,
}: Launch) {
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
    <Link href={`/launch/${id}`} className="flex gap-4 py-4 border-b border-[#eee]">
      {image ? (
        <img src={image.thumbnail_url} alt={name} className="w-20 h-20 object-cover rounded-lg shrink-0" />
      ) : (
        <div className="w-20 h-20 rounded-lg shrink-0 text-[40px] flex items-center justify-center">🚀</div>
      )}

      <div>
        <div className="font-bold text-base">{name}</div>
        <div className="text-[13px] text-muted-foreground">
          {launch_service_provider.name}
        </div>

        <div className="text-[13px]">{formattedDate}</div>
        <div className="text-[#888] text-[13px]">{status.name}</div>
      </div>
    </Link>
  );
}
