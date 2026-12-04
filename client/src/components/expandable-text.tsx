"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

// 다섯 줄까지만 보여주고, 실제로 잘렸을 때만 "더 보기"를 둔다. 전체 글은 HTML에 남는다.
export function ExpandableText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const observer = new ResizeObserver(() => setClipped(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [open, text]);

  return (
    <div>
      <p ref={ref} id={id} className={cn("leading-relaxed whitespace-pre-line", !open && "line-clamp-5")}>
        {text}
      </p>
      {(clipped || open) && (
        <Button variant="link" size="sm" className="mt-1 px-0" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? "접기" : "더 보기"}
        </Button>
      )}
    </div>
  );
}
