import { HomeLink } from "@/components/home-link";
import { Notice } from "@/components/notice";
import { SiteShell } from "@/components/site-shell";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다" };

export default function NotFound() {
  return (
    <SiteShell>
      <Notice
        title="페이지를 찾을 수 없습니다"
        description="주소가 바뀌었거나 목록에 없는 발사입니다."
        action={<HomeLink />}
      />
    </SiteShell>
  );
}
