import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Calendar, SearchX } from "lucide-react";

import { SectionHeading } from "@/components/layout/PageHeader";
import { EmptyState } from "@/components/states/EmptyState";
import { ErrorState } from "@/components/states/ErrorState";
import { SampleDataNotice } from "@/components/states/SampleDataNotice";
import { TalkCard } from "@/components/talks/TalkCard";
import { TalkThumbnail } from "@/components/talks/TalkThumbnail";
import { TopicList } from "@/components/talks/TopicTag";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SAMPLE_SEED_IDS } from "@/data/sample-recommendations";
import { DATA_SOURCE, NotFoundError } from "@/lib/api/client";
import { talkQueryOptions, talksQueryOptions } from "@/lib/api/queries";
import { talksWithSharedTopics } from "@/lib/filter-talks";

export const Route = createFileRoute("/talks/$talkId")({
  loader: async ({ context, params }) => {
    try {
      const [talk] = await Promise.all([
        context.queryClient.ensureQueryData(talkQueryOptions(params.talkId)),
        context.queryClient.ensureQueryData(talksQueryOptions()),
      ]);
      return { title: talk.title, speaker: talk.speaker, description: talk.description };
    } catch (error) {
      if (error instanceof NotFoundError) throw notFound();
      throw error;
    }
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} — ${loaderData.speaker} | TED Discover`
      : "Talk unavailable | TED Discover";
    const description = loaderData?.description ?? "This talk could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  pendingComponent: TalkDetailSkeleton,
  errorComponent: ({ reset }) => (
    <div className="container-editorial py-20">
      <ErrorState title="This talk didn't load" onRetry={reset} />
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-editorial py-20">
      <EmptyState
        icon={<SearchX />}
        title="Talk not found"
        description="We couldn't find that talk in the catalogue. It may have been removed or the link is incorrect."
        action={
          <Button asChild variant="ink">
            <Link to="/talks">Browse all talks</Link>
          </Button>
        }
      />
    </div>
  ),
  component: TalkDetailPage,
});

function TalkDetailSkeleton() {
  return (
    <div className="container-editorial py-14" role="status" aria-live="polite">
      <span className="sr-only">Loading talk…</span>
      <Skeleton className="h-4 w-32" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <Skeleton className="aspect-video w-full" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}

function TalkDetailPage() {
  const { talkId } = Route.useParams();
  const { data: talk } = useSuspenseQuery(talkQueryOptions(talkId));
  const { data: talks } = useSuspenseQuery(talksQueryOptions());
  const related = talksWithSharedTopics(talks, talk, 3);
  const hasRecommendations = DATA_SOURCE === "api" || SAMPLE_SEED_IDS.includes(talk.id);

  return (
    <>
      <section className="paper-grain border-b border-border">
        <div className="container-editorial py-10 md:py-14">
          <Link
            to="/talks"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden /> All talks
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
            <TalkThumbnail
              talk={talk}
              size="lg"
              className="animate-fade-up rounded-lg shadow-lift"
            />

            <div className="flex flex-col">
              <p className="eyebrow">{talk.speaker}</p>
              <p className="mt-1 text-sm text-muted-foreground">{talk.speakerRole}</p>
              <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] md:text-5xl">
                {talk.title}
              </h1>
              <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Year</dt>
                  <Calendar className="size-4" aria-hidden />
                  <dd>{talk.year}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Duration</dt>
                  <Clock className="size-4" aria-hidden />
                  <dd>~{talk.durationMinutes} min</dd>
                </div>
              </dl>
              <TopicList topics={talk.topics} linked className="mt-5" />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={talk.tedUrl} target="_blank" rel="noreferrer">
                    Watch on TED.com <ArrowUpRight />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
                {hasRecommendations && (
                  <Button asChild size="lg" variant="editorial">
                    <Link to="/recommendations" search={{ seed: talk.id }}>
                      Find similar talks <ArrowRight />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div>
          <h2 className="font-display text-2xl">About this talk</h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/85">{talk.description}</p>
          <SampleDataNotice className="mt-8">
            <strong className="font-semibold">Sample data.</strong> This summary was written for
            the preview catalogue; durations are approximate. The official page on TED.com has the
            full talk and transcript.
          </SampleDataNotice>
        </div>
        <aside className="rounded-lg border border-border bg-card p-6">
          <h2 className="font-display text-xl">Want recommendations?</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {hasRecommendations
              ? "See five talks whose content is most similar to this one, with an explanation for each match."
              : "Sample recommendations are bundled for a few talks only. Once the recommendation API is connected, every talk will have its own five picks."}
          </p>
          <Button asChild variant={hasRecommendations ? "default" : "editorial"} className="mt-5">
            <Link
              to="/recommendations"
              search={{ seed: hasRecommendations ? talk.id : undefined }}
            >
              {hasRecommendations ? "Show five similar talks" : "View sample recommendations"}
            </Link>
          </Button>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="container-editorial">
          <SectionHeading eyebrow="Same topics" title="More on these themes" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <li key={t.id}>
                <TalkCard talk={t} className="h-full" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
