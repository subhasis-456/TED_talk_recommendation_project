import { Play } from "lucide-react";

import type { Talk, ThumbTone } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const TONE: Record<ThumbTone, string> = {
  red: "bg-thumb-red",
  ink: "bg-thumb-ink",
  ochre: "bg-thumb-ochre",
  clay: "bg-thumb-clay",
  sage: "bg-thumb-sage",
  sky: "bg-thumb-sky",
};

function initials(name: string) {
  return name
    .replace(/^Sir\s+/, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

interface TalkThumbnailProps {
  talk: Talk;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** Typographic placeholder thumbnail — no TED imagery is bundled with the sample data. */
export function TalkThumbnail({ talk, size = "md", className }: TalkThumbnailProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder thumbnail for “${talk.title}” by ${talk.speaker}`}
      className={cn(
        "thumb-pattern relative isolate flex aspect-video w-full overflow-hidden text-thumb-foreground",
        TONE[talk.tone],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-[0.18em] -right-[0.04em] font-display font-semibold leading-none tracking-tighter opacity-25",
          size === "sm" && "text-[5.5rem]",
          size === "md" && "text-[8rem]",
          size === "lg" && "text-[12rem] md:text-[16rem]",
        )}
      >
        {initials(talk.speaker)}
      </span>
      <div className="relative flex w-full flex-col justify-between p-4">
        <div className="flex items-start justify-between gap-3">
          <span className="rounded-sm bg-ink/40 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm">
            {talk.topics[0]}
          </span>
          <span
            aria-hidden
            className="grid size-9 place-items-center rounded-full bg-thumb-foreground/95 text-ink transition-transform duration-300 group-hover:scale-110"
          >
            <Play className="size-3.5 translate-x-px fill-current" />
          </span>
        </div>
        <span className="text-xs font-medium opacity-90">
          {talk.year} · {talk.durationMinutes} min
        </span>
      </div>
    </div>
  );
}
