import { koAgency, koLocation, koRocket } from "./korean-names.ts";
import type { Launch } from "@/types/launch";

// 주소의 q는 사용자가 마음대로 만들 수 있다. 여러 번 오면 첫 값을 쓴다.
export function readQuery(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

type Searchable = Pick<Launch, "name" | "rocketName" | "providerName" | "missionName" | "locationId" | "locationName">;

export function matchesQuery(launch: Searchable, query: string): boolean {
  const needle = query.toLowerCase();
  return [
    launch.name,
    launch.rocketName,
    launch.providerName,
    launch.missionName,
    launch.locationName,
    // 한국어 이름으로도 찾을 수 있게 한다.
    launch.rocketName && koRocket(launch.rocketName),
    launch.providerName && koAgency(launch.providerName),
    launch.locationName && koLocation(launch.locationId, launch.locationName),
  ].some((value) => value?.toLowerCase().includes(needle));
}
