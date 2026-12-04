import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col gap-6 py-8 text-sm leading-relaxed">
      <h1 className="text-3xl font-black">개인정보처리방침</h1>
      <p className="text-muted-foreground">
        본 사이트(jigu)는 서비스 운영을 위해 Google Analytics 및 Google AdSense를
        사용합니다. 이에 따라 쿠키 및 유사 기술이 사용될 수 있습니다.
      </p>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">수집하는 정보</h2>
        <p className="text-muted-foreground">
          회원가입 시 이메일, 닉네임, 비밀번호를 수집합니다. 비밀번호는 원문이
          아닌 해시값으로 저장합니다. 회원이 작성한 댓글과 작성 시각도 저장하며,
          닉네임과 댓글은 모든 방문자에게 공개됩니다. 가입하지 않아도 발사
          일정과 댓글을 볼 수 있습니다.
        </p>
        <p className="text-muted-foreground">
          Google AdSense를 통한 광고 게재 시 Google이 쿠키를 통해 광고 맞춤화를
          위한 데이터를 수집할 수 있습니다.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">이용 목적과 보관 기간</h2>
        <p className="text-muted-foreground">
          수집한 정보는 로그인과 댓글 기능에만 사용합니다. 계정과 댓글은 삭제를
          요청할 때까지 보관합니다. 계정 삭제는 아래 문의 이메일로 요청할 수
          있습니다.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">로그인 쿠키</h2>
        <p className="text-muted-foreground">
          로그인 상태를 유지하기 위해 쿠키를 사용합니다. 이 쿠키는 최대 30일간
          유지되며 로그아웃하면 삭제됩니다.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">광고</h2>
        <p className="text-muted-foreground">
          Google은 쿠키를 사용하여 사용자의 관심사에 맞는 광고를 표시할 수
          있습니다. 사용자는{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Google 광고 설정
          </a>
          에서 맞춤 광고를 비활성화할 수 있습니다. 자세한 내용은{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Google 개인정보처리방침
          </a>
          을 참고하세요.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">문의</h2>
        <p className="text-muted-foreground">
          개인정보 관련 문의는 사이트 운영자(jigudevelopers@gmail.com)에게
          연락하세요.
        </p>
      </div>
      <p className="text-muted-foreground/60 text-xs">
        최종 수정일: 2026년 12월 5일
      </p>
    </div>
  );
}
