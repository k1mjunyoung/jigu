import type { Metadata } from "next";
import { InfoPage, InfoRows, InfoText, TextLink } from "@/components/info-page";
import { Section } from "@/components/section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "소개",
  alternates: { canonical: "/about" },
  description: `${siteConfig.name}는 전 세계 로켓 발사 일정을 한국 시간으로 보여주는 사이트입니다.`,
};

const { calendarSubscribeUrl, contactEmail } = siteConfig;

const features = [
  {
    label: "발사 일정",
    body: (
      <>
        <TextLink href="/">홈</TextLink>에서 다음 발사까지 남은 시간과 예정된 발사, 지난 발사를 봅니다.
      </>
    ),
  },
  { label: "검색", body: "로켓, 기관, 발사장, 임무 이름으로 찾습니다. 한국어 이름으로도 찾을 수 있습니다." },
  // 관심 숨김
  // { label: "관심", body: "하트를 누른 발사를 모아 봅니다. 이 브라우저에만 저장됩니다." },
  { label: "우주 기업 시세", body: "홈과 발사 상세에서 미국 우주 기업의 지연 시세를 TradingView 위젯으로 봅니다. 투자 권유가 아닙니다." },
  { label: "발사 상세", body: "임무 설명, 중계 영상, 비행 순서를 정보가 있는 발사에서 볼 수 있습니다." },
  {
    label: "캘린더",
    body: (
      <>
        <TextLink href={calendarSubscribeUrl}>구독</TextLink>하면 날짜가 정해진 발사가 내 캘린더에 들어옵니다.
        {/* {" "}<TextLink href="/calendar.ics">ICS 파일</TextLink>로 내려받을 수도 있습니다. */}
      </>
    ),
  },
  {
    label: "댓글",
    body: (
      <>
        <TextLink href="/signup">계정을 만들면</TextLink> 발사마다 댓글을 쓸 수 있습니다.
      </>
    ),
  },
];

const data = [
  {
    label: "출처",
    body: (
      <>
        <TextLink href="https://thespacedevs.com/">The Space Devs</TextLink>의 Launch Library 2
      </>
    ),
  },
  { label: "갱신", body: "예정된 발사는 약 10분마다, 지난 발사는 약 30분마다 새로 가져옵니다." },
  {
    label: "시간",
    body: "한국 표준시(KST)로 보여줍니다. 시각이 정해지지 않은 발사는 “시각 미정”이나 “3월 중”처럼 알려진 만큼만 적습니다.",
  },
  {
    label: "정확성",
    body: "발사 일정은 날씨나 기술 문제로 자주 바뀝니다. 중요한 일정은 발사 기관의 공지를 함께 확인해 주세요.",
  },
];

export default function AboutPage() {
  return (
    <InfoPage title="jigu 소개" lead={<p>전 세계 로켓 발사 일정을 한국 시간으로 보여주는 사이트입니다.</p>}>
      <Section title="할 수 있는 것">
        <InfoRows rows={features} />
      </Section>

      <Section title="발사 정보">
        <InfoRows rows={data} />
      </Section>

      <Section title="사진과 상표">
        <InfoText>
          발사 사진은 Launch Library 2가 제공하는 것을 보여줍니다. 사진과 기관 로고의 권리는 각 권리자에게
          있습니다. jigu는 발사 기관과 제휴하거나 후원을 받는 사이트가 아닙니다.
        </InfoText>
      </Section>

      <Section title="만든 이와 문의">
        <InfoRows
          rows={[
            { label: "만든 이", body: siteConfig.creator },
            { label: "문의", body: <TextLink href={`mailto:${contactEmail}`}>{contactEmail}</TextLink> },
            { label: "개인정보", body: <TextLink href="/privacy-policy">개인정보처리방침</TextLink> },
          ]}
        />
      </Section>
    </InfoPage>
  );
}
