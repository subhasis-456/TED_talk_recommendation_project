import type { Talk, Topic } from "@/lib/api/types";

export interface TalkFilters {
  q?: string | undefined;
  topic?: Topic | undefined;
}

/** Plain keyword + topic filtering for the Explore page (not a recommender). */
export function filterTalks(talks: Talk[], { q, topic }: TalkFilters): Talk[] {
  const terms = (q ?? "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return talks.filter((talk) => {
    if (topic && !talk.topics.includes(topic)) return false;
    if (terms.length === 0) return true;
    const haystack = [talk.title, talk.speaker, talk.description, ...talk.topics]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

/** Other talks sharing at least one topic, ordered by number of shared topics. */
export function talksWithSharedTopics(talks: Talk[], talk: Talk, limit = 3): Talk[] {
  return talks
    .filter((t) => t.id !== talk.id)
    .map((t) => ({ t, shared: t.topics.filter((x) => talk.topics.includes(x)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ t }) => t);
}
