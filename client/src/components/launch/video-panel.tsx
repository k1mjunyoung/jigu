"use client";

import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { DetailView } from "@/lib/launch-detail";
import { Panel } from "./panel";

// 영상이 여럿이면 아래 단추로 바꾼다. 화면 안에서 재생할 수 없는 영상은 새 창으로 연다.
export function VideoPanel({ view }: { view: DetailView }) {
  const [picked, setPicked] = useState(0);
  const player = view.players[picked] ?? view.players[0];

  return (
    <Panel id="video">
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-muted">
        <iframe
          key={player.embedId}
          src={`https://www.youtube.com/embed/${player.embedId}${view.live ? "?autoplay=1" : ""}`}
          title="발사 영상"
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {view.players.length + view.outside.length > 1 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {view.players.map((item, i) => (
            <Button key={item.embedId} size="sm" variant={item === player ? "secondary" : "ghost"} aria-pressed={item === player} onClick={() => setPicked(i)}>
              {item.name}
            </Button>
          ))}
          {view.outside.map((item) => (
            <Button key={item.url} asChild size="sm" variant="ghost">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.name}
                <ArrowSquareOutIcon />
              </a>
            </Button>
          ))}
        </div>
      )}
    </Panel>
  );
}
