// 영어 이름을 한국어로 바꾼다. 표에 없으면 원문을 그대로 보여준다.
const UNKNOWN = "정보 없음";

const AGENCIES: Record<string, string> = {
  SpaceX: "스페이스X",
  "China Aerospace Science and Technology Corporation": "중국항천과기집단(CASC)",
  "Rocket Lab": "로켓 랩",
  Arianespace: "아리안스페이스",
  "Isar Aerospace": "이자르 에어로스페이스",
  "Russian Federal Space Agency (ROSCOSMOS)": "러시아 연방우주공사(로스코스모스)",
  "Avio S.p.A": "아비오",
  "United Launch Alliance": "유나이티드 론치 얼라이언스(ULA)",
  "Mitsubishi Heavy Industries": "미쓰비시중공업",
  "Indian Space Research Organization": "인도우주연구기구(ISRO)",
  "CAS Space": "CAS 스페이스",
  "Galactic Energy": "갤럭틱 에너지",
  LandSpace: "랜드스페이스",
  "Firefly Aerospace": "파이어플라이 에어로스페이스",
  "Blue Origin": "블루 오리진",
  "Astra Space": "아스트라",
  "Space One": "스페이스 원",
  "Skyroot Aerospace": "스카이루트 에어로스페이스",
  "Deep Blue Aerospace": "딥블루 에어로스페이스",
  "Agency for Defense Development": "국방과학연구소(ADD)",
  "i-Space": "아이스페이스",
  Latitude: "래티튜드",
  "Orienspace Technology": "오리엔스페이스",
  "European Space Agency": "유럽우주국(ESA)",
  ExPace: "엑스페이스",
  "Japan Aerospace Exploration Agency": "일본우주국(JAXA)",
  "Russian Space Forces": "러시아 우주군",
  "National Aeronautics and Space Administration": "미국 항공우주국(NASA)",
  "Korea Aerospace Research Institute": "한국항공우주연구원",
};

// 발사체는 계열 이름만 바꾸고 뒤의 형식 번호는 남긴다.
const ROCKET_FAMILIES: [string, string][] = [
  ["Falcon Heavy", "팰컨 헤비"],
  ["Falcon 9", "팰컨 9"],
  ["Starship", "스타십"],
  ["Electron", "일렉트론"],
  ["Long March", "창정"],
  ["Ariane", "아리안"],
  ["Vega", "베가"],
  ["Soyuz", "소유즈"],
  ["Atlas V", "아틀라스 V"],
  ["Vulcan", "벌컨"],
  ["New Glenn", "뉴 글렌"],
  ["Firefly Alpha", "파이어플라이 알파"],
  ["Spectrum", "스펙트럼"],
  ["Zhuque", "주췌"],
  ["Kuaizhou", "콰이저우"],
  ["Ceres", "세레스"],
  ["Kinetica", "키네티카"],
  ["Gravity", "그래비티"],
  ["Hyperbola", "하이퍼볼라"],
  ["KAIROS", "카이로스"],
  ["Vikram", "비크람"],
  ["Nebula", "네뷸라"],
  ["Nuri", "누리"],
];

// 발사장은 LL2의 location id로 찾는다.
const LOCATIONS: Record<number, string> = {
  3: "해상 발사",
  6: "플레세츠크 우주기지 (러시아)",
  8: "원창 우주발사장 (중국)",
  10: "로켓 랩 제1발사장 (뉴질랜드 마히아 반도)",
  11: "반덴버그 우주군 기지 (미국)",
  12: "케이프 커내버럴 우주군 기지 (미국)",
  13: "기아나 우주센터 (프랑스령 기아나)",
  14: "사티시 다완 우주센터 (인도)",
  15: "바이코누르 우주기지 (카자흐스탄)",
  16: "시창 위성발사센터 (중국)",
  17: "주취안 위성발사센터 (중국)",
  18: "보스토치니 우주기지 (러시아)",
  19: "타이위안 위성발사센터 (중국)",
  21: "월롭스 비행시설 (미국)",
  24: "우치노우라 우주공간관측소 (일본)",
  26: "다네가시마 우주센터 (일본)",
  27: "케네디 우주센터 (미국)",
  143: "스페이스X 스타베이스 (미국)",
  161: "안되위아 우주기지 (노르웨이)",
  166: "스페이스포트 기이 (일본)",
  178: "에스레인지 우주센터 (스웨덴)",
  185: "하이양 동방우주항 (중국)",
  186: "에틀라크 우주항 (오만)",
};

export function koAgency(name: string | null): string {
  if (!name) return UNKNOWN;
  return AGENCIES[name] ?? name;
}

export function koRocket(name: string | null): string {
  if (!name) return UNKNOWN;
  const family = ROCKET_FAMILIES.find(
    ([en]) => name === en || name.startsWith(`${en} `) || name.startsWith(`${en}-`),
  );
  return family ? family[1] + name.slice(family[0].length) : name;
}

export function koLocation(id: number | null, name: string | null): string {
  return (id === null ? undefined : LOCATIONS[id]) ?? name ?? UNKNOWN;
}

// 국가를 따로 보여주는 표에서는 발사장 뒤의 괄호(국가와 지명)를 뺀다.
export function koSite(id: number | null, name: string | null): string {
  return koLocation(id, name).replace(/ \([^()]*\)$/, "");
}

// LL2는 여러 나라가 함께 세운 기관도 나라를 하나만 준다.
const SHARED_AGENCIES: Record<string, string> = { "European Space Agency": "EU" };

const COUNTRIES: Record<string, string> = { EU: "유럽", KR: "한국" };
const regionNames = new Intl.DisplayNames(["ko"], { type: "region" });

// 발사 기관의 국가. 발사장이 있는 나라와는 다를 수 있다.
export function koProviderCountry(name: string | null, code: string | null): { flag: string; name: string } | null {
  const country = (name && SHARED_AGENCIES[name]) || code;
  if (!country || !/^[A-Z]{2}$/.test(country)) return null;
  // 국기 이모지는 두 글자 국가 코드를 지역 표시 문자로 바꾼 것이다.
  const flag = String.fromCodePoint(...[...country].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));
  return { flag, name: COUNTRIES[country] ?? regionNames.of(country) ?? country };
}
