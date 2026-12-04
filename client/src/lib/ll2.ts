// LL2 API 주소. 운영(ll)과 개발(lldev) 모두 시간당 15회 제한이고, lldev는 데이터가 오래됐다.
// 개발 중 다른 주소를 쓰려면 NEXT_PUBLIC_LL2_API_URL을 설정한다.
export const LL2_API_URL =
  process.env.NEXT_PUBLIC_LL2_API_URL ?? "https://ll.thespacedevs.com/2.3.0";
