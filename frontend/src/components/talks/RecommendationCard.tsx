import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Recommendation } from "@/lib/api/types";

import { SimilarityMeter } from "./SimilarityMeter";
import { TalkThumbnail } from "./TalkThumbnail";
import { TopicList } from "./TopicTag";

interface RecommendationCardProps {
  rank: number;
  recommendation: Recommendation;
  isSample: boolean;
}

export function RecommendationCard({ rank, recommendation, isSample }: RecommendationCardProps) {
  const { talk, similarity, sharedTerms, explanation } = recommendation;
  return (
    <article className="group grid overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow duration-300 hover:shadow-lift md:grid-cols-[auto_minmax(0,16rem)_1fr]">
      <div className="flex items-center gap-3 border-b border-border px-5 py-3 md:flex-col md:justify-center md:border-b-0 md:border-r md:px-6">
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Rank
        </span>
        <span className="font-display text-4xl leading-none text-primary">{rank}</span>
      </div>

      <Link
        to="/talks/$talkId"
        params={{ talkId: talk.id }}
        tabIndex={-1}
        aria-hidden
        className="block md:h-full"
      >
        <TalkThumbnail talk={talk} size="sm" className="md:h-full" />
      </Link>

      <div className="flex flex-col gap-4 p-5 md:p-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            {talk.speaker}
          </p>
          <h3 className="font-display text-xl leading-snug md:text-2xl">
            <Link
              to="/talks/$talkId"
              params={{ talkId: talk.id }}
              className="decoration-primary decoration-2 underline-offset-4 hover:underline"
            >
              {talk.title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {talk.description}
          </p>
        </div>

        <div className="grid gap-4 rounded-md bg-paper p-4 lg:grid-cols-[minmax(0,13rem)_1fr]">
          <SimilarityMeter
            value={similarity}
            label={isSample ? "Sample score" : "Cosine similarity"}
          />
          <div className="space-y-2">
            <p className="text-sm leading-relaxed text-foreground">
              <span className="font-semibold">Why this match: </span>
              {explanation}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Shared terms:</span>
              {sharedTerms.map((term) => (
                <span
                  key={term}
                  className="rounded-sm bg-highlight/60 px-1.5 py-0.5 font-mono text-[0.7rem] text-foreground"
                >
                  {term}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <TopicList topics={talk.topics} />
          <a
            href={talk.tedUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary"
          >
            Watch on TED.com
            <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
