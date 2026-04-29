import style from "./[id].module.css";
import { GetStaticPropsContext, InferGetStaticPropsType } from "next";
import fetchLaunch from "@/lib/fetch-launch";
import Head from "next/head";
import { calcRevalidate } from "@/lib/calc-revalidate";

export const getStaticPaths = async () => {
  return {
    paths: [], // 빌드 시 미리 만들 페이지 없음
    fallback: "blocking", // 첫 방문 시 서버에서 생성 -> 이후 캐시
  };
};

export const getStaticProps = async (context: GetStaticPropsContext) => {
  const id = context.params!.id as string;
  const launch = await fetchLaunch(id);

  if (!launch) {
    return { notFound: true };
  }

  return {
    props: { launch },
    revalidate: calcRevalidate(),
  };
};

export default function Page({
  launch,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  if (!launch) {
    return "문제가 발생했습니다. 다시 시도해주세요.";
  }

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
