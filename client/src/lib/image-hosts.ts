// next/image가 줄여서 보내는 원본 이미지의 위치. next.config.ts의 허용 목록과 화면이 함께 쓴다.
export const IMAGE_SOURCES = [
  { hostname: "thespacedevs-prod.nyc3.digitaloceanspaces.com", pathPrefix: "/media/" },
  // 개발용 LL2 API(lldev)로 수집한 발사의 사진
  { hostname: "thespacedevs-dev.nyc3.digitaloceanspaces.com", pathPrefix: "/media/" },
];

export function isOptimizable(url: string): boolean {
  try {
    const { protocol, hostname, pathname } = new URL(url);
    return (
      protocol === "https:" &&
      IMAGE_SOURCES.some((s) => s.hostname === hostname && pathname.startsWith(s.pathPrefix))
    );
  } catch {
    return false;
  }
}
