import { formatTimelineOffset } from "@/lib/format-time";
import type { TimelineEvent } from "@/types/launch";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

// 단계가 수십 개라 접어 둔다. 생중계 중에는 펼친 채로 시작한다.
export function LaunchTimeline({ events, open }: { events: TimelineEvent[]; open: boolean }) {
  return (
    <Accordion type="single" collapsible defaultValue={open ? "timeline" : undefined}>
      <AccordionItem value="timeline">
        <AccordionTrigger className="items-center border-x-0 border-t-0 border-b-border pt-0 pb-2 text-base font-bold hover:no-underline">
          타임라인 {events.length}단계
        </AccordionTrigger>
        <AccordionContent className="pb-0">
          <ol className="text-sm">
            {events.map((event, i) => (
              <li key={i} className="grid grid-cols-[5.75rem_minmax(0,1fr)] gap-3 border-b py-2">
                <span className="font-mono whitespace-nowrap tabular-nums">
                  {formatTimelineOffset(event.relativeTime)}
                </span>
                <span className="text-muted-foreground">{event.label}</span>
              </li>
            ))}
          </ol>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
