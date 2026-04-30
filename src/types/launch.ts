// ─── 응답 래퍼 ──────────────────────────────────────────
export interface LaunchListResponse {
  count: number;            // 전체 결과 수
  next: string | null;      // 다음 페이지 URL
  previous: string | null;  // 이전 페이지 URL
  results: Launch[];
}

// ─── 발사 ────────────────────────────────────────────────
export interface Launch {
  id: string;                    // 발사 고유 ID (UUID)
  name: string;                  // 발사 이름 (예: "Falcon 9 | Starlink")
  slug: string;                  // URL용 슬러그 (예: "falcon-9-starlink-1")
  status: LaunchStatus;          // 발사 상태
  last_updated: string;          // 마지막 정보 갱신 시각 (ISO 8601)
  net: string;                   // 발사 예정 시각 No Earlier Than (ISO 8601)
  net_precision: NetPrecision;   // NET 시각의 정밀도 (분/시/일 단위)
  window_start: string;          // 발사 가능 시간대 시작
  window_end: string;            // 발사 가능 시간대 종료
  probability: number | null;    // 발사 성공 확률 (0~100, null이면 미정)
  weather_concerns: string | null; // 기상 우려 사항
  failreason: string;            // 실패 사유 (실패 시에만 값 있음)
  hashtag: string | null;        // 관련 해시태그
  webcast_live: boolean;         // 현재 생중계 중 여부
  launch_service_provider: Agency; // 발사 서비스 제공 기관
  rocket: Rocket;                // 발사체 정보
  mission: Mission | null;       // 미션 정보 (없을 수도 있음)
  pad: Pad;                      // 발사대 정보
  image: LaunchImage | null;     // 대표 이미지
  program: Program[];            // 연관 우주 프로그램 목록
}

// ─── 발사 상태 ───────────────────────────────────────────
export interface LaunchStatus {
  id: number;
  name: string;        // 상태 이름 (예: "Go for Launch", "TBD")
  abbrev: string;      // 축약어 (예: "Go", "TBD")
  description: string; // 상태 상세 설명
}

// ─── NET 정밀도 ──────────────────────────────────────────
export interface NetPrecision {
  id: number;
  name: string;        // 정밀도 단위 이름 (예: "Minute", "Hour", "Day")
  abbrev: string;      // 축약어 (예: "MIN", "HR", "DAY")
  description: string;
}

// ─── 기관 (발사 서비스 제공자 / 미션 기관) ──────────────
export interface Agency {
  id: number;
  url: string;       // API 상세 URL
  name: string;      // 기관명 (예: "SpaceX", "NASA")
  abbrev: string;    // 기관 약칭 (예: "SpX", "NASA")
  type: AgencyType;  // 기관 유형 (상업/정부/민간 등)
}

export interface AgencyType {
  id: number;
  name: string; // 유형 이름 (예: "Commercial", "Government", "Private")
}

// ─── 발사체 ──────────────────────────────────────────────
export interface Rocket {
  id: number;
  configuration: RocketConfiguration; // 발사체 구성 정보
}

export interface RocketConfiguration {
  id: number;
  url: string;              // API 상세 URL
  name: string;             // 발사체 이름 (예: "Falcon 9")
  full_name: string;        // 발사체 전체 이름 (예: "Falcon 9 Block 5")
  variant: string;          // 세부 변형 (예: "Block 5", "64")
  families: RocketFamily[]; // 발사체 계열 목록
}

export interface RocketFamily {
  id: number;
  name: string; // 계열 이름 (예: "Falcon", "Ariane 6")
}

// ─── 미션 ────────────────────────────────────────────────
export interface Mission {
  id: number;
  name: string;              // 미션 이름
  type: string;              // 미션 유형 (예: "Communications", "Earth Science")
  description: string;       // 미션 상세 설명
  orbit: Orbit | null;       // 목표 궤도 (없을 수도 있음)
  image: LaunchImage | null; // 미션 이미지
  agencies: Agency[];        // 미션 참여 기관 목록
}

// ─── 궤도 ────────────────────────────────────────────────
export interface Orbit {
  id: number;
  name: string;   // 궤도 이름 (예: "Low Earth Orbit")
  abbrev: string; // 축약어 (예: "LEO", "GTO")
}

// ─── 발사대 ──────────────────────────────────────────────
export interface Pad {
  id: number;
  url: string;                  // API 상세 URL
  active: boolean;              // 현재 운용 중 여부
  name: string;                 // 발사대 이름 (예: "LC-39A")
  description: string;          // 발사대 설명
  wiki_url: string;             // 위키피디아 URL
  map_url: string;              // 구글 지도 URL
  map_image: string;            // 지도 이미지 URL
  latitude: number;             // 위도
  longitude: number;            // 경도
  country: Country;             // 소속 국가
  location: PadLocation;        // 발사 기지 정보
  total_launch_count: number;   // 누적 발사 횟수
}

// ─── 발사 기지 ───────────────────────────────────────────
export interface PadLocation {
  id: number;
  name: string;                  // 기지 이름 (예: "Kennedy Space Center, FL, USA")
  active: boolean;               // 현재 운용 중 여부
  description: string;           // 기지 설명
  timezone_name: string;         // 시간대 (예: "America/New_York")
  latitude: number;              // 위도
  longitude: number;             // 경도
  country: Country;              // 소속 국가
  total_launch_count: number;    // 누적 발사 횟수
  total_landing_count: number;   // 누적 착륙 횟수
}

// ─── 국가 ────────────────────────────────────────────────
export interface Country {
  id: number;
  name: string;          // 국가명 (예: "United States of America")
  alpha_2_code: string;  // ISO 2자리 코드 (예: "US")
  alpha_3_code: string;  // ISO 3자리 코드 (예: "USA")
}

// ─── 이미지 ──────────────────────────────────────────────
export interface LaunchImage {
  id: number;
  name: string;              // 이미지 이름/설명
  image_url: string;         // 원본 이미지 URL
  thumbnail_url: string;     // 썸네일 이미지 URL
  credit: string;            // 이미지 저작권자
  license: ImageLicense;     // 이미지 라이선스 정보
  single_use: boolean;       // 단일 사용 제한 여부
  variants: ImageVariant[];  // 배경 유형별 변형 이미지 목록
}

export interface ImageLicense {
  id: number;
  name: string;         // 라이선스 이름 (예: "Unknown", "ESA Standard Licence")
  priority: number;     // 우선순위
  link: string | null;  // 라이선스 상세 링크
}

export interface ImageVariant {
  id: number;
  type: { id: number; name: string }; // 변형 유형 (예: "transparent for dark background")
  image_url: string;
}

// ─── 우주 프로그램 ───────────────────────────────────────
export interface Program {
  id: number;
  name: string;              // 프로그램 이름 (예: "Amazon Leo", "Starlink")
  description: string;       // 프로그램 설명
  info_url: string;          // 공식 정보 URL
  wiki_url: string;          // 위키피디아 URL
  image: LaunchImage | null; // 프로그램 대표 이미지
  agencies: Agency[];        // 참여 기관 목록
  start_date: string;        // 프로그램 시작일
  end_date: string | null;   // 프로그램 종료일 (진행 중이면 null)
  type: { id: number; name: string }; // 프로그램 유형
}
