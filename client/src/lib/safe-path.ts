// 로그인 뒤 돌아갈 주소. 우리 사이트 안의 경로만 허용한다.
export function safeNextPath(next: string | undefined): string {
  if (!next || !next.startsWith("/")) return "/";
  // "//host", "/\host"는 브라우저가 다른 사이트로 해석한다.
  if (next.startsWith("//") || /[\\\u0000-\u001f]/.test(next)) return "/";
  return next;
}
