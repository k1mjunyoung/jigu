import type { NextConfig } from "next";
import { IMAGE_SOURCES } from "./src/lib/image-hosts";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: IMAGE_SOURCES.map(({ hostname, pathPrefix }) => ({
      protocol: "https" as const,
      hostname,
      pathname: `${pathPrefix}**`,
    })),
    // 원본 주소가 바뀌지 않는 한 같은 사진이므로 한 번 줄인 결과를 한 달 둔다.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
};

export default nextConfig;
