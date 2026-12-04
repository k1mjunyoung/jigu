"use client";

import Image from "next/image";
import { useLaunchImage } from "@/lib/use-launch-image";

// 상세 화면의 큰 사진. 사진이 없으면 자리를 차지하지 않는다.
export function LaunchPhoto({ url, name }: { url: string | null; name: string }) {
  const image = useLaunchImage(url, { originalOnFailure: true });
  if (!image) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-muted">
      {/* 칸보다 가로로 긴 원본은 좌우를 잘라 쓰므로 칸 너비보다 크게 받는다. */}
      <Image {...image} alt={name} fill priority sizes="(min-width: 768px) 900px, 125vw" className="object-cover dark:brightness-90" />
    </div>
  );
}
