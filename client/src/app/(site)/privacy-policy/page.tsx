import type { Metadata } from "next";
import { InfoPage, InfoRows, InfoText, TextLink } from "@/components/info-page";
import { Section } from "@/components/section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  robots: { index: false, follow: false },
};

// 서버가 저장하는 항목이나 화면이 접속하는 외부 서비스가 바뀌면 이 페이지도 함께 고친다.
const UPDATED = "2026년 12월 6일";

const { contactEmail } = siteConfig;
const mail = <TextLink href={`mailto:${contactEmail}`}>{contactEmail}</TextLink>;
const googlePrivacy = <TextLink href="https://policies.google.com/privacy">Google 개인정보처리방침</TextLink>;

const collected = [
  {
    label: "회원가입",
    body: "이메일, 닉네임, 비밀번호. 비밀번호는 원문이 아니라 해시값(bcrypt)으로 저장합니다.",
  },
  { label: "로그인", body: "로그인 상태를 확인하는 토큰의 해시값과 만료 시각." },
  { label: "댓글", body: "내용, 작성 시각, 작성한 계정, 댓글을 쓴 발사." },
  { label: "방문 통계", body: "Google Analytics가 쿠키로 방문한 페이지, 브라우저와 기기 정보 등을 수집합니다." },
];

const retention = [
  { label: "계정", body: "삭제를 요청할 때까지 보관합니다." },
  { label: "댓글", body: "직접 삭제하면 바로 지웁니다. 남은 댓글은 계정 삭제를 요청할 때까지 보관합니다." },
  {
    label: "로그인 기록",
    body: "로그아웃하면 바로 지웁니다. 로그아웃하지 않은 기록은 30일이 지나면 쓸 수 없고, 계정을 삭제할 때 지웁니다.",
  },
  {
    label: "방문 통계",
    body: "Google Analytics가 모은 방문 기록은 14개월 동안 보관합니다. 방문자를 구분하는 정보는 다시 방문하면 그때부터 14개월을 셉니다. 개인을 가리지 않고 합산한 통계는 더 오래 남습니다.",
  },
];

const cookies = [
  {
    label: "로그인",
    body: "jigu_session. 로그인 상태를 유지합니다. 최대 30일 동안 남고 로그아웃하면 삭제됩니다. 화면의 스크립트는 읽을 수 없습니다.",
  },
  { label: "방문 통계", body: "Google Analytics가 방문자를 구분하는 쿠키를 사용합니다." },
  { label: "영상", body: "발사 영상이 있는 페이지에서는 YouTube가 쿠키를 사용할 수 있습니다." },
  { label: "시세", body: "홈과 발사 상세의 시세 위젯에서 TradingView가 쿠키를 사용할 수 있습니다." },
];

const externals = [
  {
    label: "Google Analytics",
    body: <>방문 통계를 냅니다. {googlePrivacy}</>,
  },
  {
    label: "YouTube",
    body: <>발사 상세 페이지에서 영상을 보여줄 때 접속합니다. {googlePrivacy}</>,
  },
  {
    label: "TradingView",
    body: (
      <>
        홈과 발사 상세에서 우주 기업의 시세를 보여줄 때 접속합니다.{" "}
        <TextLink href="https://www.tradingview.com/privacy-policy/">TradingView 개인정보처리방침</TextLink>
      </>
    ),
  },
  {
    label: "발사 사진",
    body: "The Space Devs의 저장소처럼 사진이 있는 외부 서버에서 받습니다.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPage
      title="개인정보처리방침"
      lead={
        <>
          <p className="break-keep">
            jigu가 어떤 정보를 받고, 어디에 쓰고, 언제까지 보관하는지 정리했습니다. 가입하지 않아도 발사 일정과
            댓글을 볼 수 있습니다.
          </p>
          <p className="text-xs">최종 수정일 {UPDATED}</p>
        </>
      }
    >
      <Section title="수집하는 정보">
        <InfoRows rows={collected} />
        <InfoText>닉네임과 댓글은 모든 방문자에게 공개됩니다. 이메일은 다른 방문자에게 보이지 않습니다.</InfoText>
      </Section>

      <Section title="이용 목적">
        <InfoText>
          이메일과 비밀번호는 로그인에, 닉네임은 댓글 작성자 표시에 씁니다. 댓글은 해당 발사 페이지에 게시합니다.
          방문 통계는 사이트를 개선하는 데 씁니다.
        </InfoText>
      </Section>

      <Section title="보관 기간과 삭제">
        <InfoRows rows={retention} />
        <InfoText>계정 삭제는 {mail}로 요청해 주세요. 계정과 댓글, 로그인 기록을 지웁니다.</InfoText>
      </Section>

      <Section title="쿠키">
        <InfoRows rows={cookies} />
        <InfoText>
          브라우저 설정에서 쿠키를 지우거나 막을 수 있습니다. 쿠키를 막으면 로그인할 수 없습니다. Google
          Analytics 수집은{" "}
          <TextLink href="https://tools.google.com/dlpage/gaoptout">차단 부가기능</TextLink>으로도 끌 수 있습니다.
        </InfoText>
      </Section>

      <Section title="브라우저에만 남는 정보">
        {/* 관심 숨김: 계정과 연동할 때 관심 발사의 저장 위치를 다시 적는다. */}
        <InfoText>
          최근 본 발사는 브라우저 저장소에만 남고 서버로 보내지 않습니다. 브라우저의 사이트 데이터를
          지우면 함께 지워집니다.
        </InfoText>
      </Section>

      <Section title="외부 서비스">
        <InfoRows rows={externals} />
        <InfoText>
          위 서비스에는 방문자의 브라우저가 직접 접속하므로 IP 주소와 브라우저 정보가 전달됩니다. 지금은 광고를
          게재하지 않습니다. 광고를 넣게 되면 먼저 이 방침을 고칩니다.
        </InfoText>
      </Section>

      <Section title="이용자의 권리와 문의">
        <InfoText>
          자신의 정보를 열람, 정정, 삭제하거나 처리를 멈춰 달라고 요청할 수 있습니다. 개인정보에 관한 요청과
          문의는 사이트 운영자({mail})에게 보내 주세요. 방침이 바뀌면 이 페이지의 내용과 최종 수정일을 고칩니다.
        </InfoText>
      </Section>
    </InfoPage>
  );
}
