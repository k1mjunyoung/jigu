import type { ReactNode } from "react";
import { AgencyLogo } from "@/components/agency-logo";
import { LiveBadge } from "@/components/live-bade";
import { Badge } from "@/components/ui/badge";
import { isDawnInKorea } from "@/lib/format-time";
import { shortTime } from "@/lib/home-view";
import { koAgency, koProviderCountry, koRocket, koSite } from "@/lib/korean-names";
import { type DetailView, headline } from "@/lib/launch-detail";
import { launchStatus } from "@/lib/launch-status";
import { isScheduled } from "@/lib/launch-view";
import { cn } from "@/lib/utils";
import type { Launch } from "@/types/launch";

// 영상이 있는 발사의 머리. 이름, 큰 남은 시간(또는 결과), 요약, 단추.
export function LaunchHeader({ launch, view, now, actions }: {
  launch: Launch;
  view: DetailView;
  now: number | null;
  actions: ReactNode;
}) {
  const { value, caption } = headline(launch, now);
  const country = koProviderCountry(launch.providerName, launch.providerCountryCode);
  const facts = [
    ["발사 시각", `${shortTime(launch, now)}${isDawnInKorea(launch.net, launch.netPrecision) ? " 새벽" : ""}`],
    ["발사장", koSite(launch.locationId, launch.locationName)],
    ["기업", [country?.flag, koAgency(launch.providerName)].filter(Boolean).join(" ")],
    ...(view.orbit ? [["궤도", view.orbit]] : []),
  ];

  // 머리의 폭은 옆 패널에 따라 달라지므로 요약 칸은 머리의 폭을 보고 두 줄로 편다.
  return (
    <div className="@container flex flex-wrap items-center gap-x-6 gap-y-3 border-b px-5 py-4">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2">
          <AgencyLogo launch={launch} decorative className="size-6 shrink-0" />
          <span className="text-base font-bold whitespace-nowrap">{koRocket(launch.rocketName)}</span>
          <span className="max-w-80 min-w-0 truncate text-sm font-normal text-muted-foreground">{launch.missionName ?? launch.name}</span>
        </h1>
        <p className="mt-1 flex flex-wrap items-baseline gap-2">
          <span className={cn("text-3xl font-extrabold tabular-nums", launch.statusId === 3 && "text-emerald-400", (launch.statusId === 4 || launch.statusId === 7) && "text-destructive")}>
            {value || " "}
          </span>
          <span className="text-sm text-muted-foreground">{caption}</span>
          {view.live ? <LiveBadge /> : isScheduled(launch) && <Badge variant="outline">{launchStatus(launch.statusId, launch.statusName).label}</Badge>}
        </p>
      </div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-0.5 border-l pl-5 text-xs @[62rem]:grid-cols-[auto_11rem_auto_12rem]">
        {facts.map(([label, text]) => (
          <div key={label} className="contents">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="truncate" title={text}>{text}</dd>
          </div>
        ))}
      </dl>
      <div className="ml-auto flex gap-2">{actions}</div>
    </div>
  );
}
