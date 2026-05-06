import type { MetadataRoute } from "next";
import { getAllLaunches } from "@/lib/fetch-launches";
import { siteConfig } from "@/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const launches = await getAllLaunches();

  const launchUrls: MetadataRoute.Sitemap = launches.map((launch) => ({
    url: `${siteConfig.url}/launch/${launch.id}`,
    lastModified: new Date(launch.net),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    ...launchUrls,
  ];
}
