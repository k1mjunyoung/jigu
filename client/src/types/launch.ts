// 우리 서버(/api/launches)의 응답 형태. server/launch/LaunchResponse.java와 맞춘다.
export interface Launch {
  id: string;
  name: string;
  statusId: number; // 3 성공, 4 실패, 7 부분 실패
  statusName: string;
  net: string; // 발사 예정 시각 (ISO 8601)
  netPrecision: string | null; // "SEC", "MIN", "HR", "DAY", "M", "Q1"…
  providerId: number | null;
  providerName: string | null;
  providerAbbrev: string | null;
  providerCountryCode: string | null; // ISO 2자리
  rocketName: string | null;
  padName: string | null;
  locationId: number | null;
  locationName: string | null;
  missionName: string | null;
  missionDescription: string | null;
  missionOrbit: string | null;
  imageUrl: string | null;
  thumbnailUrl: string | null; // LL2가 만든 256px 사진
  webcastLive: boolean;
  updatedAt: string | null; // 원본 데이터가 갱신된 시각
  syncedAt: string; // 서버가 마지막으로 수집한 시각
}

// 상세 응답에만 있는 값. 서버가 http(s) 주소만 우선순위 순으로 준다.
export interface LaunchDetail extends Launch {
  details: {
    videos: Video[];
    links: InfoLink[];
    timeline: TimelineEvent[];
  };
}

export interface Video {
  url: string;
  title: string | null;
  source: string | null;
  publisher: string | null;
  live: boolean;
}

export interface InfoLink {
  url: string;
  title: string | null;
  source: string | null;
}

export interface TimelineEvent {
  label: string | null;
  relativeTime: string; // 발사 기준 ISO 8601 duration (예: "-PT38M")
}
