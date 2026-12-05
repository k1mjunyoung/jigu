import Link from "next/link";
import { hasCalendarDate } from "@/lib/format-time";
import { remaining } from "@/lib/home-view";
import { koRocket } from "@/lib/korean-names";
import type { Launch } from "@/types/launch";

// 화면 아래에 붙는 가까운 발사들.
export function Ticker({ upcoming, now }: { upcoming: Launch[]; now: number | null }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-11 items-center gap-6 overflow-x-auto border-t bg-background px-5 text-xs whitespace-nowrap">
      <Link href="/about" className="font-semibold">데이터 출처</Link>
      {upcoming.filter((l) => hasCalendarDate(l.netPrecision)).slice(0, 8).map((launch) => (
        <Link key={launch.id} href={`/launch/${launch.id}`} className="flex gap-2">
          <span className="text-muted-foreground">{koRocket(launch.rocketName)}</span>
          <span className="font-semibold tabular-nums">{remaining(launch, now)}</span>
        </Link>
      ))}
    </div>
  );
}
