import { HeartIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export function HeartButton({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-pressed={on}
      aria-label={on ? "관심에서 빼기" : "관심에 담기"}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      <HeartIcon weight="fill" className={on ? "text-rose-400" : "text-muted-foreground/40"} />
    </Button>
  );
}
