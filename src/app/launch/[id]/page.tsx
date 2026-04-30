import style from "./page.module.css";
import Head from "next/head";
import { Launch } from "@/types/launch";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_LL2_DEV_API_URL}/launches/${id}/?format=json&mode=detailed`,
  );
  if (!response.ok) return <div>오류발생</div>;

  const launch = (await response.json()) as Launch;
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
    <>
      <Head>
        <title>런치드 LAUNCHED | {name}</title>
        <meta property="og:image" content={image?.image_url} />
        <meta property="og:title" content={`런치드 LAUNCHED | ${name}`} />
        <meta
          property="og:description"
          content={`${name}의 발사 스케줄을 확인하세요`}
        />
      </Head>
      <div className={style.container}>
        <div
          className={style.image_container}
          style={{
            backgroundImage: image ? `url('${image.image_url}')` : "none",
          }}
        >
          {image ? (
            <img src={image.image_url} alt={name} />
          ) : (
            <div className={style.noImage}>🚀</div>
          )}
        </div>

        <div className={style.name}>{name}</div>
        <div className={style.status}>{status.name}</div>

        <div className={style.info_group}>
          <div className={style.info_row}>
            <span className={style.label}>발사 예정</span>
            <span>{formattedDate}</span>
          </div>
          <div className={style.info_row}>
            <span className={style.label}>로켓</span>
            <span>{rocket.configuration.name}</span>
          </div>
          <div className={style.info_row}>
            <span className={style.label}>기관</span>
            <span>{launch_service_provider.name}</span>
          </div>
          <div className={style.info_row}>
            <span className={style.label}>발사장</span>
            <span>
              {pad.name} · {pad.location.name}
            </span>
          </div>
        </div>

        {mission && (
          <div className={style.mission}>
            <div className={style.mission_title}>{mission.name}</div>
            {mission.orbit && (
              <div className={style.orbit}>{mission.orbit.name}</div>
            )}
            {mission.description && (
              <div className={style.mission_desc}>{mission.description}</div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
