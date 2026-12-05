import { isOptimizable } from "./image-hosts.ts";

// 한 칸에 사진을 넣어 보는 순서. 앞의 것이 실패하면 다음 것을 쓴다.
export interface ImageAttempt {
  src: string;
  unoptimized: boolean; // true면 next/image를 거치지 않고 주소를 그대로 받는다.
}

const asIs = (src: string): ImageAttempt => ({ src, unoptimized: true });
// 허용 목록 밖의 주소는 next/image가 거부하므로 그대로 받는다.
const resized = (src: string): ImageAttempt => ({ src, unoptimized: !isOptimizable(src) });

// 목록의 작은 칸. LL2의 작은 사진을 먼저 쓰고, 없거나 실패하면 원본을 줄여서 받는다.
// 원본은 10MB가 넘기도 해서 줄이기에 실패해도 그대로 받지는 않는다.
export function thumbnailAttempts({ thumbnailUrl, imageUrl }: { thumbnailUrl?: string | null; imageUrl: string | null }): ImageAttempt[] {
  return [...(thumbnailUrl ? [asIs(thumbnailUrl)] : []), ...(imageUrl ? [resized(imageUrl)] : [])];
}

// 큰 칸. 줄인 사진을 먼저 쓰고, 실패하면 원본을 받는다.
export function photoAttempts(imageUrl: string | null): ImageAttempt[] {
  if (!imageUrl) return [];
  return isOptimizable(imageUrl) ? [resized(imageUrl), asIs(imageUrl)] : [asIs(imageUrl)];
}
