const url = process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.jigu.dev";
const contactEmail = "me@kimjunyoung.com";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "jigu",
  title: process.env.NEXT_PUBLIC_SITE_TITLE ?? "jigu — 실시간 로켓 발사 트래커",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ??
    "전 세계 로켓 발사 일정을 실시간으로 확인하세요. SpaceX, NASA, 블루오리진 등 주요 우주 기관의 발사 정보를 한눈에.",
  url,
  // 캘린더 앱이 구독으로 받아들이는 주소.
  calendarSubscribeUrl: `${url.replace(/^https?:/, "webcal:")}/calendar.ics`,
  contactEmail,
  feedbackUrl: `mailto:${contactEmail}?subject=${encodeURIComponent("jigu 의견")}`,
  // 링크를 공유할 때 붙는 그림. 발사 사진이 없는 화면에서 쓴다.
  shareImage: { url: "/og-image.png", width: 1200, height: 630, alt: "jigu 로켓 발사 일정" },
  creator: "k1mjunyoung",
  keywords: ["로켓 발사", "우주 발사", "SpaceX", "NASA", "발사 일정", "우주 뉴스"],
};
