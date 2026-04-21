import { Launch } from "@/types/launch";
import style from "./launch-item.module.css";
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
    <Link href={`/launch/${id}`} className={style.container}>
      {image ? (
        <img src={image.thumbnail_url} alt={name} />
      ) : (
        <div className={style.noImage}>No Image</div>
      )}

      <div>
        <div className={style.name}>{name}</div>
        <div className={style.provider}>
          {launch_service_provider.name}
          {/* <span className={style.status}>{rocket.configuration.name}</span> */}
        </div>

        <div className={style.info}>{formattedDate}</div>
        <div className={style.status}>{status.name}</div>
      </div>
    </Link>
  );
}
