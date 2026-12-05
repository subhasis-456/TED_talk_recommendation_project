import type { Topic } from "@/lib/api/types";
import { cn } from "@/lib/utils";

interface TopicFilterProps {
  topics: Topic[];
  selected?: Topic | undefined;
  onSelect: (topic: Topic | undefined) => void;
  counts?: Partial<Record<Topic, number>>;
}

const chip =
  "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors";

export function TopicFilter({ topics, selected, onSelect, counts }: TopicFilterProps) {
  return (
    <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
      <button
        type="button"
        aria-pressed={!selected}
        onClick={() => onSelect(undefined)}
        className={cn(
          chip,
          !selected
            ? "border-foreground bg-foreground text-background"
            : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground",
        )}
      >
        All topics
      </button>
      {topics.map((topic) => {
        const active = selected === topic;
        return (
          <button
            key={topic}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(active ? undefined : topic)}
            className={cn(
              chip,
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground",
            )}
          >
            {topic}
            {counts?.[topic] !== undefined && (
              <span className={cn("text-xs tabular-nums", active ? "opacity-80" : "opacity-60")}>
                {counts[topic]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
