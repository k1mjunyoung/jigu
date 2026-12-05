"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatTimelineOffset } from "@/lib/format-time";
import { cn } from "@/lib/utils";
import type { TimelineEvent } from "@/types/launch";
import { Panel } from "./panel";

const PREVIEW = 8;

// 단계가 수십 개라 앞부분만 보여준다. 생중계 중에는 펼친 채로 시작한다. 접힌 단계도 HTML에 남긴다.
export function LaunchTimeline({ events, live }: { events: TimelineEvent[]; live: boolean }) {
  const [open, setOpen] = useState(live);

  return (
    <Panel title="타임라인" extra={`${events.length}단계`}>
      <ol className="text-xs">
        {events.map((event, i) => (
          <li key={i} className={cn("grid grid-cols-[5rem_minmax(0,1fr)] gap-3 border-b py-2", !open && i >= PREVIEW && "hidden")}>
            <span className={cn("font-mono whitespace-nowrap tabular-nums", event.relativeTime.startsWith("-") ? "text-sky-400" : "text-rose-400")}>
              {formatTimelineOffset(event.relativeTime)}
            </span>
            <span className="text-muted-foreground">{event.label}</span>
          </li>
        ))}
      </ol>
      {events.length > PREVIEW && (
        <Button variant="ghost" size="sm" className="mt-1 w-full" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "접기" : `${events.length - PREVIEW}단계 더 보기`}
        </Button>
      )}
    </Panel>
  );
}
