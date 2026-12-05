import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, FlaskConical, Inbox } from "lucide-react";
import { useId } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/states/EmptyState";
import { ErrorState } from "@/components/states/ErrorState";
import { RecommendationCard } from "@/components/talks/RecommendationCard";
import { TalkThumbnail } from "@/components/talks/TalkThumbnail";
import { TopicList } from "@/components/talks/TopicTag";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DEFAULT_SAMPLE_SEED_ID, SAMPLE_SEED_IDS } from "@/data/sample-recommendations";
import { DATA_SOURCE, NotFoundError } from "@/lib/api/client";
import { recommendationsQueryOptions, talksQueryOptions } from "@/lib/api/queries";
import type { RecommendationResult, Talk } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const DEFAULT_SEED = DATA_SOURCE === "api" ? "0" : DEFAULT_SAMPLE_SEED_ID;
const TOP_K = 5;

export const Route = createFileRoute("/recommendations")({
  validateSearch: (search: Record<string, unknown>): { seed?: string | undefined } => {
    const seed = search["seed"];
    return { seed: typeof seed === "string" && seed ? seed : undefined };
  },
  loaderDeps: ({ search }) => ({ seed: search.seed ?? DEFAULT_SEED }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(talksQueryOptions());
    try {
      await context.queryClient.ensureQueryData(recommendationsQueryOptions(deps.seed, TOP_K));
    } catch (error) {
      // An unknown seed is rendered as an in-page empty state, not a route error.
      if (!(error instanceof NotFoundError)) throw error;
    }
  },
  head: () => ({
    meta: [
      { title: "Recommendations — TED Discover" },
      {
        name: "description",
        content:
          "Five TED Talk recommendations with similarity scores, shared terms and plain-language explanations.",
      },
      { property: "og:title", content: "Recommendations — TED Discover" },
      {
        property: "og:description",
        content: "Five content-based TED Talk recommendations, each with an explanation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  pendingComponent: RecommendationsSkeleton,
  errorComponent: ({ reset }) => (
    <div className="container-editorial py-20">
      <ErrorState
        title="Recommendations didn't load"
        message="We couldn't reach the recommendation service. Please try again in a moment."
        onRetry={reset}
      />
    </div>
  ),
  component: RecommendationsPage,
});

function RecommendationsSkeleton() {
  return (
    <div className="container-editorial space-y-5 py-20" role="status" aria-live="polite">
      <span className="sr-only">Loading recommendations…</span>
      <Skeleton className="h-40 w-full" />
      {Array.from({ length: TOP_K }, (_, i) => (
        <Skeleton key={i} className="h-44 w-full" />
      ))}
    </div>
  );
}

function RecommendationsPage() {
  const { seed: seedParam } = Route.useSearch();
  const seedId = seedParam ?? DEFAULT_SEED;
  const navigate = useNavigate({ from: "/recommendations" });
  const { data: talks } = useSuspenseQuery(talksQueryOptions());
  const isSampleMode = DATA_SOURCE === "sample";

  const selectSeed = (id: string) =>
    navigate({ search: { seed: id }, resetScroll: false });

  const sampleSeeds = SAMPLE_SEED_IDS.flatMap((id) => talks.filter((t) => t.id === id));
  const seedTalk = talks.find((t) => t.id === seedId);

  return (
    <>
      <PageHeader
        eyebrow={isSampleMode ? "Sample recommendation experience" : "Recommendations"}
        title="Five talks, chosen by their ideas."
        description="Pick a talk you enjoyed. We rank the five talks whose content is most similar, and show exactly why each one made the list."
      />

      <div className="container-editorial pt-10">
        {isSampleMode && (
          <div
            role="note"
            className="flex gap-3 rounded-lg border border-primary/30 bg-primary-soft/60 p-5"
          >
            <FlaskConical className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <div className="space-y-1 text-sm leading-relaxed">
              <p className="font-semibold text-foreground">
                This is illustrative sample output — nothing is computed here.
              </p>
              <p className="text-muted-foreground">
                Scores, shared terms and explanations were written by hand to demonstrate the
                interface. Real results will come from the TF-IDF and cosine-similarity model in
                the recommendation API.{" "}
                <Link to="/about" className="font-medium text-foreground underline underline-offset-2">
                  How the model works
                </Link>
              </p>
            </div>
          </div>
        )}

        <SeedPicker
          talks={talks}
          sampleSeeds={sampleSeeds}
          selectedId={seedId}
          onSelect={selectSeed}
          isSampleMode={isSampleMode}
        />

        {seedTalk ? (
          <RecommendationResults seedTalk={seedTalk} />
        ) : (
          <EmptyState
            className="mt-10"
            icon={<Inbox />}
            title="We don't know that talk"
            description="The talk in this link isn't in the catalogue. Choose one of the talks above to see recommendations."
          />
        )}
      </div>
    </>
  );
}

function SeedPicker({
  talks,
  sampleSeeds,
  selectedId,
  onSelect,
  isSampleMode,
}: {
  talks: Talk[];
  sampleSeeds: Talk[];
  selectedId: string;
  onSelect: (id: string) => void;
  isSampleMode: boolean;
}) {
  const selectId = useId();
  return (
    <section aria-labelledby="seed-heading" className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="seed-heading" className="font-display text-2xl">
          Start from a talk you liked
        </h2>
        <div className="flex items-center gap-2">
          <label htmlFor={selectId} className="text-sm text-muted-foreground">
            Or choose any talk
          </label>
          <select
            id={selectId}
            value={selectedId}
            onChange={(e) => onSelect(e.target.value)}
            className="h-10 max-w-[16rem] rounded-md border border-input bg-card px-3 text-sm text-foreground"
          >
            {talks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.speaker} — {t.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isSampleMode && sampleSeeds.length > 0 && (
        <ul className="mt-5 grid gap-3 md:grid-cols-3" aria-label="Talks with sample recommendations">
          {sampleSeeds.map((t) => {
            const active = t.id === selectedId;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelect(t.id)}
                  className={cn(
                    "group flex w-full items-center gap-4 rounded-lg border bg-card p-3 text-left transition-all",
                    active
                      ? "border-primary shadow-lift ring-1 ring-primary"
                      : "border-border hover:border-foreground/30 hover:shadow-card",
                  )}
                >
                  <TalkThumbnail talk={t} size="sm" className="w-24 shrink-0 rounded-sm [&_span]:hidden" />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {t.speaker}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block font-display text-base leading-snug">
                      {t.title}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function RecommendationResults({ seedTalk }: { seedTalk: Talk }) {
  const { data: result } = useSuspenseQuery(recommendationsQueryOptions(seedTalk.id, TOP_K));

  return (
    <section aria-labelledby="results-heading" className="mt-12">
      <SeedSummary talk={seedTalk} />

      {result && result.items.length > 0 ? (
        <ResultList result={result} />
      ) : (
        <EmptyState
          className="mt-8"
          icon={<Inbox />}
          title="No sample recommendations for this talk yet"
          description={
            <>
              This preview bundles sample results for three talks only. Once the recommendation
              API is connected, every talk in the catalogue will get its own five picks.
            </>
          }
          action={SAMPLE_SEED_IDS.slice(0, 1).map((id) => (
            <Button key={id} asChild variant="ink">
              <Link to="/recommendations" search={{ seed: id }} resetScroll={false}>
                View a sample result
              </Link>
            </Button>
          ))}
        />
      )}
    </section>
  );
}

function SeedSummary({ talk }: { talk: Talk }) {
  return (
    <div className="grid gap-6 rounded-xl bg-ink p-6 text-ink-foreground md:grid-cols-[14rem_1fr] md:p-8">
      <TalkThumbnail talk={talk} size="sm" className="rounded-md" />
      <div className="flex flex-col justify-center gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-foreground/60">
          Because you liked
        </p>
        <h2 id="results-heading" className="font-display text-2xl leading-snug md:text-3xl">
          {talk.title}
        </h2>
        <p className="text-sm text-ink-foreground/70">
          {talk.speaker} · {talk.year}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <TopicList topics={talk.topics} />
          <a
            href={talk.tedUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary"
          >
            Watch on TED.com <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function ResultList({ result }: { result: RecommendationResult }) {
  return (
    <>
      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl">
          Top {result.items.length} recommendations
        </h3>
        {result.isSample && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary-deep">
            <FlaskConical className="size-3.5" aria-hidden /> Sample output · illustrative scores
          </span>
        )}
      </div>
      <ol className="mt-5 space-y-5">
        {result.items.map((rec, i) => (
          <li key={rec.talk.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
            <RecommendationCard rank={i + 1} recommendation={rec} isSample={result.isSample} />
          </li>
        ))}
      </ol>
    </>
  );
}
