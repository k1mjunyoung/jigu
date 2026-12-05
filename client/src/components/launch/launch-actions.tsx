import { CalendarPlusIcon, HeartIcon, PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import type { DetailView } from "@/lib/launch-detail";
import { cn } from "@/lib/utils";

// 영상이 화면 안에 있으면 그 자리로 내려가고, 밖의 영상은 새 창으로 연다.
export function WatchButton({ view, className }: { view: DetailView; className?: string }) {
  const outside = view.players.length === 0 ? view.outside[0] : undefined;
  if (view.players.length === 0 && !outside) return null;
  return (
    <Button asChild size="lg" className={cn("bg-rose-600 px-4 text-white hover:bg-rose-500", className)}>
      <a href={outside?.url ?? "#video"} {...(outside && { target: "_blank", rel: "noopener noreferrer" })}>
        <PlayIcon weight="fill" />
        {view.live ? "생중계 보기" : "영상 보기"}
      </a>
    </Button>
  );
}

export function FavoriteButton({ on, onToggle, labeled = false }: { on: boolean; onToggle: () => void; labeled?: boolean }) {
  return (
    <Button
      variant="secondary"
      size={labeled ? "lg" : "icon-lg"}
      className={cn(labeled && "px-4")}
      aria-pressed={on}
      aria-label={labeled ? undefined : on ? "관심에서 빼기" : "관심에 담기"}
      onClick={onToggle}
    >
      <HeartIcon weight="fill" className={on ? "text-rose-400" : "text-muted-foreground/60"} />
      {labeled && (on ? "관심에 담김" : "관심에 담기")}
    </Button>
  );
}

export function CalendarButton({ launchId, labeled = false, className }: { launchId: string; labeled?: boolean; className?: string }) {
  return (
    <Button asChild variant={labeled ? "outline" : "secondary"} size={labeled ? "lg" : "icon-lg"} className={cn(labeled && "px-4", className)}>
      <a href={`/launch/${launchId}/calendar.ics`} aria-label={labeled ? undefined : "캘린더에 추가"}>
        {labeled ? "캘린더에 추가" : <CalendarPlusIcon />}
      </a>
    </Button>
  );
}
