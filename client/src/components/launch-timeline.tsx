import { formatTimelineOffset } from "@/lib/format-time";
import type { TimelineEvent } from "@/types/launch";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Card, CardContent } from "./ui/card";

// 단계가 수십 개라 접어 둔다. 생중계 중에는 펼친 채로 시작한다.
export function LaunchTimeline({ events, open }: { events: TimelineEvent[]; open: boolean }) {
  return (
    <Card className="py-1">
      <CardContent>
        <Accordion type="single" collapsible defaultValue={open ? "timeline" : undefined}>
          <AccordionItem value="timeline">
            <AccordionTrigger className="text-base">타임라인 {events.length}단계</AccordionTrigger>
            <AccordionContent>
              <ol className="flex flex-col gap-2 text-sm">
                {events.map((event, i) => (
                  <li key={i} className="flex justify-between gap-3">
                    <span className="min-w-0 text-muted-foreground">{event.label}</span>
                    <span className="shrink-0 font-mono whitespace-nowrap tabular-nums">
                      {formatTimelineOffset(event.relativeTime)}
                    </span>
                  </li>
                ))}
              </ol>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
