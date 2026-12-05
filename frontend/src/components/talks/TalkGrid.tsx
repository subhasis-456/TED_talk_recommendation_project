import type { Talk } from "@/lib/api/types";

import { TalkCard } from "./TalkCard";

export function TalkGrid({ talks }: { talks: Talk[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {talks.map((talk, i) => (
        <li
          key={talk.id}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
        >
          <TalkCard talk={talk} className="h-full" />
        </li>
      ))}
    </ul>
  );
}
