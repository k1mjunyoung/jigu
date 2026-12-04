// LL2 기관 id별 로고 파일(public/agency). 없는 기관은 로고를 보여주지 않는다.
export const AGENCY_LOGOS: Record<number, string> = {
  31: "/agency/isro.svg",
  41: "/agency/kari.jpg",
  63: "/agency/roscosmos.png",
  88: "/agency/casc.webp",
  98: "/agency/mitsubishi.svg",
  115: "/agency/arianespace.svg",
  121: "/agency/spacex.svg",
  124: "/agency/ula.svg",
  147: "/agency/rocketlab.svg",
};

export function agencyLogo(providerId: number | null): string | null {
  return (providerId !== null && AGENCY_LOGOS[providerId]) || null;
}

// 로고가 없을 때 원 안에 넣는 두 글자. 약자가 없으면 이름에서 만든다.
export function agencyInitials(abbrev: string | null, name: string | null): string | null {
  return (abbrev || name || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase() || null;
}
