import { Link } from "@tanstack/react-router";

import type { Topic } from "@/lib/api/types";
import { cn } from "@/lib/utils";

interface TopicTagProps {
  topic: Topic;
  linked?: boolean | undefined;
  className?: string | undefined;
}

const base =
  "inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground";

export function TopicTag({ topic, linked = false, className }: TopicTagProps) {
  if (!linked) return <span className={cn(base, className)}>{topic}</span>;
  return (
    <Link
      to="/talks"
      search={{ topic }}
      className={cn(base, "transition-colors hover:border-primary hover:text-primary", className)}
    >
      {topic}
    </Link>
  );
}

export function TopicList({
  topics,
  linked,
  className,
}: {
  topics: Topic[];
  linked?: boolean | undefined;
  className?: string | undefined;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Topics">
      {topics.map((t) => (
        <li key={t}>
          <TopicTag topic={t} linked={linked} />
        </li>
      ))}
    </ul>
  );
}
