import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `${siteConfig.name}는 전 세계 로켓 발사 일정을 실시간으로 제공하는 서비스입니다.`,
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-6 py-8 max-w-none text-sm leading-relaxed">
      <h1 className="text-3xl font-black">About jigu</h1>
      <p className="text-muted-foreground">
        jigu는우주 발사 일정에 관심 있는 사람들을 위한 실시간 트래커입니다. SpaceX,
        NASA, 블루오리진 등 전 세계 주요 발사 기관의 정보를{" "}
        <a
          href="https://thespacedevs.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          The Space Devs API
        </a>
        를 통해 제공합니다.
      </p>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">만든 이</h2>
        <p className="text-muted-foreground">
          jigu.dev — 프론트엔드 개발자
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">데이터 출처</h2>
        <p className="text-muted-foreground">
          발사 데이터는{" "}
          <a
            href="https://thespacedevs.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            The Space Devs
          </a>
          에서 제공합니다.
        </p>
      </div>
    </div>
  );
}
