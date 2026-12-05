import type { ReactNode } from "react";
import { LinkIcon } from "@phosphor-icons/react";
import { formatLaunchTime } from "@/lib/format-time";
import { koAgency, koLocation, koProviderCountry, koRocket } from "@/lib/korean-names";
import type { DetailLink } from "@/lib/launch-detail";
import type { Launch } from "@/types/launch";

export function LaunchFacts({ launch }: { launch: Launch }) {
  const rocket = koRocket(launch.rocketName);
  const country = koProviderCountry(launch.providerName, launch.providerCountryCode);
  const rows: [string, ReactNode][] = [
    ["발사 시각", formatLaunchTime(launch.net, launch.netPrecision)],
    ["로켓", <>{rocket}{launch.rocketName && launch.rocketName !== rocket && <span className="ml-2 text-muted-foreground">{launch.rocketName}</span>}</>],
    ["기업", <>{koAgency(launch.providerName)}{country && <span className="ml-2 text-muted-foreground">{country.flag} {country.name}</span>}</>],
    ["발사장", koLocation(launch.locationId, launch.locationName)],
    ...(launch.padName ? [["발사대", launch.padName] as [string, ReactNode]] : []),
  ];

  return (
    <dl>
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3 border-b py-2 last:border-0">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LaunchLinks({ links }: { links: DetailLink[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.url} className="border-b last:border-0">
          <a href={link.url} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 py-2 outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring">
            <LinkIcon className="shrink-0 text-muted-foreground" />
            <span className="min-w-0 break-words">
              <span className="block">{link.label}</span>
              <span className="block text-xs text-muted-foreground">{[link.kind, link.by].filter(Boolean).join(", ")}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
