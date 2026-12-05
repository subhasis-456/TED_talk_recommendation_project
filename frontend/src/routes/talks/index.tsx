
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SearchX, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/states/EmptyState";
import { ErrorState } from "@/components/states/ErrorState";
import { SampleDataNotice } from "@/components/states/SampleDataNotice";
import { SearchBar } from "@/components/talks/SearchBar";
import { TalkGrid } from "@/components/talks/TalkGrid";
import { TalkGridSkeleton } from "@/components/talks/TalkCardSkeleton";
import { TopicFilter } from "@/components/talks/TopicFilter";
import { Button } from "@/components/ui/button";
import { ALL_TOPICS } from "@/data/sample-talks";
import { talksQueryOptions } from "@/lib/api/queries";
import type { Topic } from "@/lib/api/types";
import { filterTalks } from "@/lib/filter-talks";

interface ExploreSearch {
  q?: string | undefined;
  topic?: Topic | undefined;
}

export const Route = createFileRoute("/talks/")({
  validateSearch: (search: Record<string, unknown>): ExploreSearch => {
    const rawQ = search["q"];
    const q = typeof rawQ === "string" && rawQ.trim() ? rawQ : undefined;
    const topic = ALL_TOPICS.find((t) => t === search["topic"]);
    return { q, topic };
  },
  head: () => ({
    meta: [
      { title: "Explore TED Talks — TED Discover" },
      {
        name: "description",
        content: "Search TED Talks by title, speaker or idea and filter by topic.",
      },
      { property: "og:title", content: "Explore TED Talks — TED Discover" },
      {
        property: "og:description",
        content: "Search TED Talks by title, speaker or idea and filter by topic.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(talksQueryOptions()),
  pendingComponent: () => (
    <div className="container-editorial py-20">
      <TalkGridSkeleton count={9} />
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="container-editorial py-20">
      <ErrorState onRetry={reset} />
    </div>
  ),
  component: ExplorePage,
});

function ExplorePage() {
  const { data: talks } = useSuspenseQuery(talksQueryOptions());
  const { q, topic } = Route.useSearch();
  const navigate = useNavigate({ from: "/talks/" });
  const [draft, setDraft] = useState(q ?? "");

  // Pagination settings
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 20;

  // Keep the input in sync when the URL changes (e.g. back button, topic links).
  useEffect(() => setDraft(q ?? ""), [q]);

  // Push the query to the URL shortly after typing stops.
  useEffect(() => {
    const next = draft.trim() || undefined;
    if (next === q) return;
    const id = setTimeout(
      () => navigate({ search: (prev) => ({ ...prev, q: next }), replace: true }),
      250,
    );
    return () => clearTimeout(id);
  }, [draft, q, navigate]);

  const results = useMemo(() => filterTalks(talks, { q, topic }), [talks, q, topic]);

  const counts = useMemo(() => {
    const byQuery = filterTalks(talks, { q });
    return Object.fromEntries(
      ALL_TOPICS.map((t) => [t, byQuery.filter((talk) => talk.topics.includes(t)).length]),
    ) as Record<Topic, number>;
  }, [talks, q]);

  // Reset to the first page when search or topic changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [q, topic]);

  // Calculate pagination
  const totalPages = Math.ceil(results.length / pageSize);

  const paginatedResults = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return results.slice(startIndex, startIndex + pageSize);
  }, [results, currentPage]);

  const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4));

  const visiblePages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => startPage + index,
  );

  const clearAll = () => {
    setDraft("");
    setCurrentPage(1);
    navigate({ search: {} });
  };

  return (
    <>
      <PageHeader
        eyebrow="Explore Talks"
        title="Browse the catalogue"
        description="Search across titles, speakers and descriptions, then narrow down by topic."
      >
        <SearchBar value={draft} onChange={setDraft} size="lg" className="max-w-2xl" />
      </PageHeader>

      <div className="container-editorial pt-10">
        <TopicFilter
          topics={ALL_TOPICS}
          selected={topic}
          counts={counts}
          onSelect={(t) => navigate({ search: (prev) => ({ ...prev, topic: t }) })}
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-semibold text-foreground">{results.length}</span>{" "}
            {results.length === 1 ? "talk" : "talks"}
            {topic && (
              <>
                {" "}in <span className="font-semibold text-foreground">{topic}</span>
              </>
            )}
            {q && (
              <>
                {" "}matching “<span className="font-semibold text-foreground">{q}</span>”
              </>
            )}
          </p>
          <SampleDataNotice compact />
        </div>

        <div className="mt-8">
          {results.length > 0 ? (
            <TalkGrid talks={paginatedResults} />
          ) : (
            <EmptyState
              icon={<SearchX />}
              title="No talks match that"
              description="Try a broader keyword, a different topic, or clear your filters to see the full catalogue."
              action={
                <Button variant="ink" onClick={clearAll}>
                  Clear filters
                </Button>
              }
            />
          )}
        </div>

        {/* Pagination controls */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              <ChevronLeft className="size-4" />
              Previous
            </Button>

            {visiblePages.map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "ink" : "outline"}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}

        <SampleDataNotice className="mt-12" />
      </div>
    </>
  );
}
