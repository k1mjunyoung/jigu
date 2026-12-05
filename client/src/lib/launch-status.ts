// LL2 상태 id별 표시. lifted는 발사대를 이미 떠났다는 뜻이고, completed는 결과가 나왔다는 뜻이다.
export interface LaunchStatus {
  label: string;
  lifted: boolean;
  completed: boolean;
}

const status = (label: string, lifted = false, completed = false): LaunchStatus => ({ label, lifted, completed });

const STATUS: Record<number, LaunchStatus> = {
  1: status("발사 확정"),
  2: status("일정 미정"),
  3: status("성공", true, true),
  4: status("실패", true, true),
  5: status("보류"),
  6: status("비행 중", true),
  7: status("부분 실패", true, true),
  8: status("확인 중"),
  9: status("탑재체 분리", true),
};

// 모르는 상태는 서버가 준 이름을 그대로 쓴다.
export function launchStatus(id: number, fallbackName: string): LaunchStatus {
  return STATUS[id] ?? status(fallbackName);
}
