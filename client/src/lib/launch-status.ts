// LL2 상태 id별 표시. lifted는 발사대를 이미 떠났다는 뜻이다.
export interface LaunchStatus {
  label: string;
  variant: "default" | "secondary" | "destructive" | "success" | "warning" | "blue";
  lifted: boolean;
}

const STATUS: Record<number, LaunchStatus> = {
  1: { label: "발사 확정", variant: "default", lifted: false },
  2: { label: "일정 미정", variant: "secondary", lifted: false },
  3: { label: "성공", variant: "success", lifted: true },
  4: { label: "실패", variant: "destructive", lifted: true },
  5: { label: "보류", variant: "warning", lifted: false },
  6: { label: "비행 중", variant: "blue", lifted: true },
  7: { label: "부분 실패", variant: "warning", lifted: true },
  8: { label: "확인 중", variant: "secondary", lifted: false },
  9: { label: "탑재체 분리", variant: "blue", lifted: true },
};

// 모르는 상태는 서버가 준 이름을 그대로 쓴다.
export function launchStatus(id: number, fallbackName: string): LaunchStatus {
  return STATUS[id] ?? { label: fallbackName, variant: "default", lifted: false };
}
