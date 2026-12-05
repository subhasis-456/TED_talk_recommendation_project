import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Compass, Sparkles, Text } from "lucide-react";

import heroStage from "@/assets/hero-stage.jpg";
import { SectionHeading } from "@/components/layout/PageHeader";
import { ErrorState } from "@/components/states/ErrorState";
import { SampleDataNotice } from "@/components/states/SampleDataNotice";
import { TalkGrid } from "@/components/talks/TalkGrid";
import { TalkGridSkeleton } from "@/components/talks/TalkCardSkeleton";
import { TalkThumbnail } from "@/components/talks/TalkThumbnail";
import { Button } from "@/components/ui/button";
import { ALL_TOPICS, FEATURED_TALK_IDS } from "@/data/sample-talks";
import { talksQueryOptions } from "@/lib/api/queries";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TED Discover — Find TED Talks worth your time" },
      {
        name: "description",
        content:
          "A personalized TED Talks discovery platform. Search, filter by topic and explore content-based recommendations.",
      },
      { property: "og:title", content: "TED Discover — Find TED Talks worth your time" },
      {
        property: "og:description",
        content: "Search, filter and explore content-based TED Talk recommendations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(talksQueryOptions()),
  pendingComponent: () => (
    <div className="container-editorial py-20">
      <TalkGridSkeleton />
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="container-editorial py-20">
      <ErrorState onRetry={reset} />
    </div>
  ),
  component: HomePage,
});

const STEPS = [
  {
    icon: Text,
    title: "Read the talk",
    body: "Each talk's title, description and topics become a text document.",
  },
  {
    icon: Sparkles,
    title: "Weigh the words",
    body: "TF-IDF scores the words that make a talk distinctive, not just frequent.",
  },
  {
    icon: Compass,
    title: "Find the neighbours",
    body: "Cosine similarity ranks the talks whose ideas point the same way.",
  },
];

function HomePage() {
  const { data: talks } = useSuspenseQuery(talksQueryOptions());

  const featured = FEATURED_TALK_IDS.flatMap((id) => talks.filter((t) => t.id === id));
  const spotlight = talks.find((t) => t.id === "brene-brown-the-power-of-vulnerability");

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroStage}
          alt=""
          width={1536}
          height={1152}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="container-editorial grid gap-10 py-20 md:py-28 lg:grid-cols-[1.2fr_1fr] lg:py-32">
          <div className="animate-fade-up">
            <p className="eyebrow">Personalized TED Talks</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.02] md:text-7xl">
              Ideas worth <em className="font-normal text-primary">discovering</em>, picked for
              you.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/75">
              Start with a talk you loved. TED Discover finds others that share its ideas, using
              transparent, content-based recommendations.
            </p>
            <div className="mt-9">
              <Button asChild size="xl">
                <Link to="/talks">
                  Explore TED Talks <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="border-b border-border bg-paper">
        <div className="container-editorial flex flex-col gap-4 py-6 md:flex-row md:items-center">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Browse topics
          </p>
          <ul className="flex flex-wrap gap-2">
            {ALL_TOPICS.map((topic) => (
              <li key={topic}>
                <Link
                  to="/talks"
                  search={{ topic }}
                  className="inline-flex h-8 items-center rounded-full border border-border bg-card px-3.5 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {topic}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured */}
      <section className="container-editorial pt-20">
        <SectionHeading
          eyebrow="Featured"
          title="Talks to start with"
          action={<SampleDataNotice compact />}
        />
        <TalkGrid talks={featured} />
      </section>

      {/* How it works */}
      <section className="container-editorial pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight md:text-5xl">
              Recommendations you can actually explain.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              No black boxes. Every suggestion comes with a similarity score and the shared ideas
              behind it.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-4 bg-card p-6">
                <span className="font-display text-5xl text-primary">0{i + 1}</span>
                <step.icon className="size-5 text-foreground" aria-hidden />
                <h3 className="font-display text-xl">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sample recommendation teaser */}
      {spotlight && (
        <section className="container-editorial pt-24">
          <div className="grid overflow-hidden rounded-xl bg-ink text-ink-foreground md:grid-cols-2">
            <TalkThumbnail talk={spotlight} size="lg" className="md:aspect-auto md:h-full" />
            <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
              <p className="eyebrow">Sample recommendation experience</p>
              <h2 className="font-display text-3xl font-medium leading-tight md:text-4xl">
                Loved “{spotlight.title}”? Recommendations finds five talks that share its ideas.
              </h2>
              <p className="leading-relaxed text-ink-foreground/70">
                See ranked matches with similarity scores, shared terms and plain-language
                explanations. Clearly labelled sample output.
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
