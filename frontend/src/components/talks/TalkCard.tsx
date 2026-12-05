import { Link } from "@tanstack/react-router";

import type { Talk } from "@/lib/api/types";
import { cn } from "@/lib/utils";

import { TalkThumbnail } from "./TalkThumbnail";
import { TopicList } from "./TopicTag";

interface TalkCardProps {
  talk: Talk;
  className?: string;
  showDescription?: boolean;
}

export function TalkCard({ talk, className, showDescription = true }: TalkCardProps) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift",
        className,
      )}
    >
      <TalkThumbnail talk={talk} size="sm" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
          {talk.speaker}
        </p>
        <h3 className="font-display text-xl leading-snug text-foreground">
          <Link
            to="/talks/$talkId"
            params={{ talkId: talk.id }}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline group-hover:underline decoration-primary decoration-2 underline-offset-4"
          >
            {talk.title}
          </Link>
        </h3>
        {showDescription && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {talk.description}
          </p>
        )}
        <TopicList topics={talk.topics} className="relative z-10 mt-auto pt-2" />
      </div>
    </article>
  );
}
