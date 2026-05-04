// ─── 응답 래퍼 ──────────────────────────────────────────
export interface LaunchListResponse {
  count: number;            // 전체 결과 수 (예: 550)
  next: string | null;      // 다음 페이지 URL
  previous: string | null;  // 이전 페이지 URL
  results: Launch[];
}

// ─── 발사 ────────────────────────────────────────────────
export interface Launch {
  id: string;                                      // UUID (예: "8ffb4866-43c9-46c1-aaac-05bd37891b0a")
  url: string;                                     // API 상세 URL
  name: string;                                    // 발사 이름 (예: "Falcon 9 Block 5 | Starlink Group 6-84")
  response_mode: string;                           // 응답 모드 (예: "normal", "detailed")
  slug: string;                                    // URL 슬러그 (예: "falcon-9-block-5-starlink-group-6-84")
  launch_designator: string | null;                // 발사 지정자 (예: "2025-092")
  status: LaunchStatus;                            // 발사 상태
  last_updated: string;                            // 마지막 정보 갱신 시각 (예: "2025-05-04T17:04:59Z")
  net: string;                                     // 발사 예정 시각 No Earlier Than (예: "2025-05-04T08:54:40Z")
  net_precision: NetPrecision;                     // NET 시각의 정밀도
  window_end: string;                              // 발사 가능 시간대 종료 (예: "2025-05-04T12:48:00Z")
  window_start: string;                            // 발사 가능 시간대 시작 (예: "2025-05-04T08:54:40Z")
  image: LaunchImage | null;                       // 대표 이미지
  infographic: LaunchImage | null;                 // 인포그래픽 이미지
  probability: number | null;                      // 발사 성공 확률 0~100 (예: 60)
  weather_concerns: string | null;                 // 기상 우려 사항 (예: "Anvil Cloud Rules, Cumulus Cloud Rule")
  failreason: string;                              // 실패 사유 (실패 시에만 값 있음)
  hashtag: string | null;                          // 관련 해시태그 (예: "#Starlink")
  launch_service_provider: Agency;                 // 발사 서비스 제공 기관
  rocket: Rocket;                                  // 발사체 정보
  mission: Mission | null;                         // 미션 정보
  pad: Pad;                                        // 발사대 정보
  webcast_live: boolean;                           // 현재 생중계 중 여부
  program: Program[];                              // 연관 우주 프로그램 목록
  orbital_launch_attempt_count: number | null;     // 전체 궤도 발사 시도 횟수 (예: 6944)
  location_launch_attempt_count: number | null;    // 해당 발사장 누적 발사 시도 횟수 (예: 264)
  pad_launch_attempt_count: number | null;         // 해당 발사대 누적 발사 시도 횟수 (예: 206)
  agency_launch_attempt_count: number | null;      // 해당 기관 누적 발사 시도 횟수 (예: 503)
  orbital_launch_attempt_count_year: number | null;  // 올해 궤도 발사 시도 횟수 (예: 95)
  location_launch_attempt_count_year: number | null; // 올해 해당 발사장 발사 횟수 (예: 12)
  pad_launch_attempt_count_year: number | null;      // 올해 해당 발사대 발사 횟수 (예: 12)
  agency_launch_attempt_count_year: number | null;   // 올해 해당 기관 발사 횟수 (예: 54)
  flightclub_url: string | null;                   // FlightClub 궤도 분석 URL
  updates: Update[];                               // 발사 상태 업데이트 목록
  info_urls: InfoUrl[];                            // 공식 정보 페이지 링크 목록
  vid_urls: VidUrl[];                              // 영상 링크 목록 (YouTube, X 등)
  timeline: TimelineEvent[];                       // 발사 전 타임라인 이벤트 목록
  pad_turnaround: string | null;                   // 이전 발사 이후 회전 시간 (예: "P5DT6H20M30S")
  mission_patches: MissionPatch[];                 // 미션 패치 이미지 목록
}

// ─── 발사 상태 ───────────────────────────────────────────
export interface LaunchStatus {
  id: number;          // 상태 ID (예: 1=Go, 2=TBD, 3=Success, 4=Failure, 8=TBC)
  name: string;        // 상태 이름 (예: "Go for Launch", "Launch Successful", "To Be Determined")
  abbrev: string;      // 축약어 (예: "Go", "Success", "TBD")
  description: string; // 상태 상세 설명
}

// ─── NET 정밀도 ──────────────────────────────────────────
export interface NetPrecision {
  id: number;          // 정밀도 ID (예: 0=Second)
  name: string;        // 정밀도 이름 (예: "Second", "Minute", "Hour", "Day")
  abbrev: string;      // 축약어 (예: "SEC", "MIN", "HR", "DAY")
  description: string; // 정밀도 설명
}

// ─── 기관 ────────────────────────────────────────────────
export interface Agency {
  response_mode?: string;                    // 응답 모드 (예: "normal", "list")
  id: number;                                // 기관 ID (예: 121)
  url: string;                               // API 상세 URL
  name: string;                              // 기관명 (예: "SpaceX", "NASA")
  abbrev: string;                            // 기관 약칭 (예: "SpX", "NASA")
  type: AgencyType;                          // 기관 유형
  featured?: boolean;                        // 주요 기관 여부
  country?: Country[];                       // 소속 국가 목록
  description?: string;                      // 기관 설명
  administrator?: string;                    // 대표자 (예: "CEO: Elon Musk")
  founding_year?: number;                    // 설립 연도 (예: 2002)
  launchers?: string;                        // 보유 발사체 (예: "Falcon | Starship")
  spacecraft?: string;                       // 보유 우주선 (예: "Dragon")
  parent?: Agency | null;                    // 상위 기관
  image?: LaunchImage | null;                // 대표 이미지
  logo?: LaunchImage | null;                 // 로고 이미지
  social_logo?: LaunchImage | null;          // 소셜 미디어용 로고
  info_url?: string | null;                  // 공식 홈페이지 (예: "https://www.spacex.com/")
  wiki_url?: string | null;                  // 위키피디아 URL
  social_media_links?: SocialMediaLink[];    // 소셜 미디어 링크 목록
  total_launch_count?: number;               // 누적 발사 횟수 (예: 673)
  consecutive_successful_launches?: number;  // 연속 성공 발사 횟수 (예: 158)
  successful_launches?: number;              // 성공한 발사 횟수 (예: 658)
  failed_launches?: number;                  // 실패한 발사 횟수 (예: 15)
  pending_launches?: number;                 // 예정된 발사 횟수 (예: 118)
  consecutive_successful_landings?: number;  // 연속 성공 착륙 횟수 (예: 158)
  successful_landings?: number;              // 성공한 착륙 횟수 (예: 619)
  failed_landings?: number;                  // 실패한 착륙 횟수 (예: 27)
  attempted_landings?: number;               // 시도한 착륙 횟수 (예: 645)
}

export interface AgencyType {
  id: number;   // 유형 ID (예: 1=Government, 3=Commercial)
  name: string; // 유형 이름 (예: "Commercial", "Government", "Private")
}

// ─── 소셜 미디어 링크 ────────────────────────────────────
export interface SocialMediaLink {
  id: number; // 링크 ID
  social_media: {
    id: number;
    name: string;          // 플랫폼 이름 (예: "Youtube", "X", "LinkedIn")
    url: string | null;    // 플랫폼 기본 URL
    logo: LaunchImage | null;
  };
  url: string; // 기관의 해당 플랫폼 URL (예: "https://www.youtube.com/@spacex")
}

// ─── 발사체 ──────────────────────────────────────────────
export interface Rocket {
  id: number;                          // 발사체 인스턴스 ID
  configuration: RocketConfiguration; // 발사체 구성 정보
  launcher_stage: LauncherStage[];     // 부스터 스테이지 정보 목록
  spacecraft_stage: unknown[];         // 우주선 스테이지 목록
  payloads: unknown[];                 // 탑재체 목록
}

export interface RocketConfiguration {
  response_mode?: string;                    // 응답 모드
  id: number;                                // 구성 ID (예: 164)
  url: string;                               // API 상세 URL
  name: string;                              // 발사체 이름 (예: "Falcon 9")
  full_name: string;                         // 전체 이름 (예: "Falcon 9 Block 5")
  variant: string;                           // 세부 변형 (예: "Block 5")
  families: RocketFamily[];                  // 발사체 계열 목록
  active?: boolean;                          // 현재 운용 중 여부
  is_placeholder?: boolean;                  // 플레이스홀더 여부
  reusable?: boolean;                        // 재사용 가능 여부
  manufacturer?: Agency;                     // 제조사
  program?: Program[];                       // 연관 프로그램
  image?: LaunchImage | null;                // 발사체 이미지
  info_url?: string | null;                  // 공식 정보 URL
  wiki_url?: string | null;                  // 위키피디아 URL
  description?: string;                      // 발사체 설명
  alias?: string;                            // 별칭
  min_stage?: number;                        // 최소 스테이지 수 (예: 2)
  max_stage?: number;                        // 최대 스테이지 수 (예: 2)
  length?: number | null;                    // 전체 길이 m (예: 70.0)
  diameter?: number | null;                  // 직경 m (예: 3.65)
  maiden_flight?: string | null;             // 첫 비행일 (예: "2018-05-11")
  launch_cost?: number | null;               // 발사 비용 USD (예: 52000000)
  launch_mass?: number | null;               // 발사 중량 톤 (예: 549.0)
  leo_capacity?: number | null;              // 저궤도 탑재 용량 kg (예: 22800.0)
  gto_capacity?: number | null;              // 정지 전이 궤도 탑재 용량 kg (예: 8300.0)
  geo_capacity?: number | null;              // 정지 궤도 탑재 용량 kg
  sso_capacity?: number | null;              // 태양동기 궤도 탑재 용량 kg
  to_thrust?: number | null;                 // 이륙 추력 kN (예: 7607.0)
  apogee?: number | null;                    // 최고 고도 km (예: 200.0)
  total_launch_count?: number;               // 누적 발사 횟수 (예: 579)
  consecutive_successful_launches?: number;  // 연속 성공 발사 횟수
  successful_launches?: number;              // 성공 발사 횟수
  failed_launches?: number;                  // 실패 발사 횟수
  pending_launches?: number;                 // 예정 발사 횟수
  attempted_landings?: number;               // 시도한 착륙 횟수
  successful_landings?: number;              // 성공한 착륙 횟수
  failed_landings?: number;                  // 실패한 착륙 횟수
  consecutive_successful_landings?: number;  // 연속 성공 착륙 횟수
  fastest_turnaround?: string | null;        // 최단 재발사 준비 시간 (예: "PT1H5M")
}

export interface RocketFamily {
  response_mode?: string;                    // 응답 모드
  id: number;                                // 계열 ID (예: 1)
  name: string;                              // 계열 이름 (예: "Falcon")
  manufacturer?: Agency[];                   // 제조사 목록
  parent?: null;                             // 상위 계열
  description?: string;                      // 계열 설명
  active?: boolean;                          // 현재 운용 중 여부
  maiden_flight?: string | null;             // 계열 첫 비행일 (예: "2006-03-24")
  total_launch_count?: number;               // 계열 누적 발사 횟수
  consecutive_successful_launches?: number;  // 연속 성공 발사 횟수
  successful_launches?: number;              // 성공 발사 횟수
  failed_launches?: number;                  // 실패 발사 횟수
  pending_launches?: number;                 // 예정 발사 횟수
  attempted_landings?: number;               // 시도한 착륙 횟수
  successful_landings?: number;              // 성공한 착륙 횟수
  failed_landings?: number;                  // 실패한 착륙 횟수
  consecutive_successful_landings?: number;  // 연속 성공 착륙 횟수
}

// ─── 부스터 스테이지 ─────────────────────────────────────
export interface LauncherStage {
  id: number;                              // 스테이지 ID
  type: string;                            // 스테이지 유형 (예: "Core")
  reused: boolean;                         // 재사용 여부
  launcher_flight_number: number;          // 해당 부스터의 비행 횟수 (예: 20)
  launcher: Launcher;                      // 부스터 상세 정보
  previous_flight_date: string | null;     // 이전 비행일 (예: "2025-04-06T03:07:20Z")
  turn_around_time: string | null;         // 재사용 준비 시간 (예: "P28DT5H47M20S")
  previous_flight: unknown | null;         // 이전 비행 정보
  landing: Landing | null;                 // 착륙 정보
}

export interface Launcher {
  response_mode?: string;                // 응답 모드
  id: number;                            // 부스터 ID (예: 120)
  url: string;                           // API 상세 URL
  flight_proven: boolean;                // 재사용 검증 여부
  serial_number: string;                 // 시리얼 넘버 (예: "B1078")
  is_placeholder: boolean;               // 플레이스홀더 여부
  status: { id: number; name: string };  // 부스터 상태 (예: {id: 3, name: "active"})
  image: LaunchImage | null;             // 부스터 이미지
  details: string;                       // 부스터 상세 설명
  successful_landings: number;           // 성공한 착륙 횟수 (예: 27)
  attempted_landings: number;            // 시도한 착륙 횟수
  flights: number;                       // 총 비행 횟수 (예: 27)
  last_launch_date: string | null;       // 마지막 발사일 (예: "2026-03-22T14:47:00Z")
  first_launch_date: string | null;      // 첫 발사일 (예: "2023-03-02T05:34:14Z")
  fastest_turnaround: string | null;     // 최단 재발사 준비 시간 (예: "P20DT11H50M20S")
}

// ─── 착륙 ────────────────────────────────────────────────
export interface Landing {
  id: number;                                                              // 착륙 ID
  url: string;                                                             // API 상세 URL
  attempt: boolean;                                                        // 착륙 시도 여부
  success: boolean | null;                                                 // 착륙 성공 여부
  description: string;                                                     // 착륙 설명 (예: "B1078 has landed on ASDS ASOG after its 20th flight.")
  downrange_distance: number | null;                                       // 착륙 지점까지 거리 km (예: 600.0)
  landing_location: LandingLocation;                                       // 착륙 위치
  type: { id: number; name: string; abbrev: string; description: string }; // 착륙 유형 (예: "Autonomous Spaceport Drone Ship")
}

export interface LandingLocation {
  id: number;                      // 착륙 위치 ID
  name: string;                    // 착륙 위치 이름 (예: "A Shortfall of Gravitas")
  active: boolean;                 // 현재 운용 중 여부
  abbrev: string;                  // 약칭 (예: "ASOG", "LZ-1")
  description: string;             // 착륙 위치 설명
  location: unknown | null;        // 상위 위치 정보
  longitude: number | null;        // 경도
  latitude: number | null;         // 위도
  image: LaunchImage | null;       // 착륙 위치 이미지
  successful_landings: number;     // 성공한 착륙 횟수 (예: 150)
  attempted_landings: number;      // 시도한 착륙 횟수 (예: 151)
  failed_landings: number;         // 실패한 착륙 횟수 (예: 1)
  celestial_body: CelestialBody;   // 소속 천체
}

// ─── 천체 ────────────────────────────────────────────────
export interface CelestialBody {
  response_mode?: string;                  // 응답 모드
  id: number;                              // 천체 ID (예: 1)
  name: string;                            // 천체 이름 (예: "Earth")
  type?: { id: number; name: string };     // 천체 유형 (예: {id: 1, name: "Planet"})
  diameter?: number;                       // 직경 m (예: 12742000.0)
  mass?: number;                           // 질량 kg (예: 5.972168e+24)
  gravity?: number;                        // 중력 m/s² (예: 9.80655)
  length_of_day?: string;                  // 자전 주기 (예: "1 00:00:00")
  atmosphere?: boolean;                    // 대기권 존재 여부
  image?: LaunchImage | null;              // 천체 이미지
  description?: string;                    // 천체 설명
  wiki_url?: string;                       // 위키피디아 URL
  total_attempted_launches?: number;       // 누적 발사 시도 횟수 (예: 7499)
  successful_launches?: number;            // 성공한 발사 횟수 (예: 6943)
  failed_launches?: number;                // 실패한 발사 횟수 (예: 556)
  total_attempted_landings?: number;       // 누적 착륙 시도 횟수 (예: 1303)
  successful_landings?: number;            // 성공한 착륙 횟수 (예: 1256)
  failed_landings?: number;                // 실패한 착륙 횟수 (예: 47)
}

// ─── 미션 ────────────────────────────────────────────────
export interface Mission {
  id: number;            // 미션 ID (예: 7190)
  name: string;          // 미션 이름 (예: "Starlink Group 6-84")
  type: string;          // 미션 유형 (예: "Communications", "Earth Science")
  description: string;   // 미션 상세 설명
  orbit: Orbit | null;   // 목표 궤도
  image: LaunchImage | null; // 미션 이미지
  agencies: Agency[];    // 미션 참여 기관 목록
  info_urls: InfoUrl[];  // 공식 정보 링크 목록
  vid_urls: VidUrl[];    // 관련 영상 링크 목록
}

// ─── 궤도 ────────────────────────────────────────────────
export interface Orbit {
  id: number;    // 궤도 ID (예: 8)
  name: string;  // 궤도 이름 (예: "Low Earth Orbit")
  abbrev: string; // 축약어 (예: "LEO", "GTO", "SSO")
  celestial_body?: { response_mode?: string; id: number; name: string }; // 소속 천체
}

// ─── 발사대 ──────────────────────────────────────────────
export interface Pad {
  id: number;                              // 발사대 ID (예: 87)
  url: string;                             // API 상세 URL
  active: boolean;                         // 현재 운용 중 여부
  agencies: Agency[];                      // 운영 기관 목록
  name: string;                            // 발사대 이름 (예: "Launch Complex 39A")
  image: LaunchImage | null;               // 발사대 이미지
  description: string;                     // 발사대 설명
  info_url: string | null;                 // 공식 정보 URL
  wiki_url: string;                        // 위키피디아 URL
  map_url: string;                         // 구글 지도 URL
  latitude: number;                        // 위도 (예: 28.60822681)
  longitude: number;                       // 경도 (예: -80.60428186)
  country: Country;                        // 소속 국가
  map_image: string;                       // 지도 이미지 URL
  total_launch_count: number;              // 누적 발사 횟수 (예: 222)
  orbital_launch_attempt_count: number;    // 누적 궤도 발사 시도 횟수 (예: 221)
  fastest_turnaround: string | null;       // 최단 재발사 준비 시간 (예: "P5DT6H20M30S")
  location: PadLocation;                   // 발사 기지 정보
}

// ─── 발사 기지 ───────────────────────────────────────────
export interface PadLocation {
  response_mode?: string;           // 응답 모드
  id: number;                       // 기지 ID (예: 27)
  url?: string;                     // API 상세 URL
  name: string;                     // 기지 이름 (예: "Kennedy Space Center, FL, USA")
  celestial_body?: CelestialBody;   // 소속 천체
  active: boolean;                  // 현재 운용 중 여부
  country: Country;                 // 소속 국가
  description: string;              // 기지 설명
  image: LaunchImage | null;        // 기지 이미지
  map_image: string;                // 지도 이미지 URL
  longitude: number;                // 경도 (예: -80.650833)
  latitude: number;                 // 위도 (예: 28.524167)
  timezone_name: string;            // 시간대 (예: "America/New_York")
  total_launch_count: number;       // 누적 발사 횟수 (예: 281)
  total_landing_count: number;      // 누적 착륙 횟수
}

// ─── 국가 ────────────────────────────────────────────────
export interface Country {
  id: number;                             // 국가 ID (예: 2)
  name: string;                           // 국가명 (예: "United States of America")
  alpha_2_code: string;                   // ISO 2자리 코드 (예: "US")
  alpha_3_code: string;                   // ISO 3자리 코드 (예: "USA")
  nationality_name?: string;              // 국적 이름 (예: "American")
  nationality_name_composed?: string;     // 합성 국적 이름 (예: "Americano")
}

// ─── 이미지 ──────────────────────────────────────────────
export interface LaunchImage {
  id: number;               // 이미지 ID (예: 1296)
  name: string;             // 이미지 이름/설명 (예: "Starlink night fairing")
  image_url: string;        // 원본 이미지 URL
  thumbnail_url: string;    // 썸네일 이미지 URL
  credit: string | null;    // 이미지 저작권자 (예: "SpaceX", "NASA")
  license: ImageLicense;    // 이미지 라이선스 정보
  single_use: boolean;      // 단일 사용 제한 여부
  variants: ImageVariant[]; // 배경 유형별 변형 이미지 목록
}

export interface ImageLicense {
  id: number;            // 라이선스 ID
  name: string;          // 라이선스 이름 (예: "CC BY-NC 2.0", "Unknown")
  priority: number;      // 우선순위 (예: 1)
  link: string | null;   // 라이선스 상세 링크
}

export interface ImageVariant {
  id: number;
  type: { id: number; name: string }; // 변형 유형 (예: "transparent for dark background")
  image_url: string;
}

// ─── 우주 프로그램 ───────────────────────────────────────
export interface Program {
  response_mode?: string;       // 응답 모드
  id: number;                   // 프로그램 ID (예: 25)
  url: string;                  // API 상세 URL
  name: string;                 // 프로그램 이름 (예: "Starlink", "Commercial Resupply Services")
  image: LaunchImage | null;    // 프로그램 대표 이미지
  info_url: string | null;      // 공식 정보 URL (예: "https://starlink.com")
  wiki_url: string;             // 위키피디아 URL
  description: string;          // 프로그램 설명
  agencies: Agency[];           // 참여 기관 목록
  start_date: string;           // 프로그램 시작일 (예: "2018-02-22T14:17:00Z")
  end_date: string | null;      // 프로그램 종료일 (진행 중이면 null)
  mission_patches: MissionPatch[]; // 미션 패치 목록
  type: { id: number; name: string }; // 프로그램 유형 (예: "Communication Constellation")
}

// ─── 미션 패치 ───────────────────────────────────────────
export interface MissionPatch {
  id: number;             // 패치 ID (예: 7)
  name: string;           // 패치 이름 (예: "Space X Starlink Mission Patch")
  priority: number;       // 우선순위 (예: 10)
  image_url: string;      // 패치 이미지 URL
  agency: Agency;         // 패치 소유 기관
  response_mode?: string; // 응답 모드
}

// ─── 비디오 URL ──────────────────────────────────────────
export interface VidUrl {
  priority: number;      // 우선순위 (숫자가 낮을수록 우선 표시, 예: 6)
  source: string;        // 플랫폼 도메인 (예: "youtube.com", "x.com")
  publisher: string;     // 게시자 (예: "The Space Devs", "NASASpaceflight")
  title: string;         // 영상 제목 (예: "SpaceX Starlink Group 6-84")
  description: string;   // 영상 설명
  feature_image: string; // 썸네일 이미지 URL (예: "https://i.ytimg.com/vi/xxxx/hqdefault.jpg")
  url: string;           // 영상 URL (예: "https://www.youtube.com/watch?v=t_nHlV2i-RY")
  type: { id: number; name: string }; // 영상 유형 (예: "Official Webcast", "Unofficial Re-stream")
  language: { id: number; name: string; code: string }; // 언어 (예: {name: "English", code: "en"})
  start_time: string | null; // 방송 시작 시각 (예: "2025-05-04T09:12:29Z")
  end_time: string | null;   // 방송 종료 시각 (예: "2025-05-04T09:29:56Z")
  live: boolean;             // 현재 생중계 중 여부
}

// ─── 정보 URL ────────────────────────────────────────────
export interface InfoUrl {
  priority: number;           // 우선순위 (예: 10)
  source: string;             // 출처 도메인 (예: "www.spacex.com")
  title: string;              // 페이지 제목 (예: "SpaceX")
  description: string;        // 페이지 설명
  feature_image: string | null; // 대표 이미지 URL
  url: string;                // 정보 페이지 URL
  type: { id: number; name: string }; // 링크 유형 (예: "Official Page")
  language: { id: number; name: string; code: string }; // 언어 정보
}

// ─── 발사 업데이트 ───────────────────────────────────────
export interface Update {
  id: number;            // 업데이트 ID (예: 10884)
  profile_image: string; // 작성자 프로필 이미지 URL
  comment: string;       // 업데이트 내용 (예: "GO for launch.")
  info_url: string;      // 관련 정보 링크
  created_by: string;    // 작성자 (예: "Cosmic_Penguin")
  created_on: string;    // 작성 시각 (예: "2025-05-03T03:22:00Z")
}

// ─── 타임라인 ────────────────────────────────────────────
export interface TimelineEvent {
  type: { id: number; abbrev: string; description: string }; // 이벤트 유형 (예: "GO for Prop Load")
  relative_time: string; // 발사 기준 상대 시간 ISO 8601 duration (예: "-PT38M" = 발사 38분 전)
}
