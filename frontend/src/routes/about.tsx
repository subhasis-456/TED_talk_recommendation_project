import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "How it works — Content-based filtering, TF-IDF & cosine similarity | TED Discover" },
      {
        name: "description",
        content:
          "How TED Discover recommends talks: content-based filtering, TF-IDF weighting and cosine similarity, explained simply.",
      },
      { property: "og:title", content: "How TED Discover recommends talks" },
      {
        property: "og:description",
        content: "Content-based filtering, TF-IDF and cosine similarity, explained simply.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PIPELINE = [
  { title: "Collect", body: "Title, description, speaker and topic tags for every talk." },
  { title: "Clean", body: "Lower-case, strip punctuation and stop words, reduce words to their root." },
  { title: "Vectorise", body: "Turn each talk into a TF-IDF vector — one weight per vocabulary term." },
  { title: "Compare", body: "Compute cosine similarity between the seed talk and every other talk." },
  { title: "Rank", body: "Return the top five, excluding the seed, with the terms that matched." },
];

function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-6 border-t border-border py-14 md:grid-cols-[10rem_1fr] md:gap-12">
      <p className="font-display text-5xl leading-none text-primary">{number}</p>
      <div className="max-w-3xl">
        <h2 id={`${id}-title`} className="font-display text-3xl font-medium leading-tight md:text-4xl">
          {title}
        </h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-foreground/85">{children}</div>
      </div>
    </section>
  );
}

function Formula({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <figure className="my-6 rounded-lg border border-border bg-card p-6 shadow-card">
      <div className="overflow-x-auto text-center font-display text-xl italic text-foreground md:text-2xl">
        {children}
      </div>
      <figcaption className="mt-4 text-center text-sm not-italic text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}

function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About · How it works"
        title="Recommendations built on what talks actually say."
        description="TED Discover uses content-based filtering: it compares the words and ideas in talks, rather than tracking what other people watched."
      />

      <div className="container-editorial">
        <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 py-8 text-sm">
          {[
            ["content-based", "Content-based filtering"],
            ["tf-idf", "TF-IDF"],
            ["cosine", "Cosine similarity"],
            ["pipeline", "The pipeline"],
            ["integration", "Backend integration"],
          ].map(([id, label]) => (
            <a key={id} href={`#${id}`} className="font-medium text-muted-foreground hover:text-primary">
              {label}
            </a>
          ))}
        </nav>

        <Section id="content-based" number="01" title="Content-based filtering">
          <p>
            A content-based recommender suggests items that resemble something you already like.
            Here, the “content” is the text describing each talk: its title, summary and topics.
          </p>
          <p>
            Unlike collaborative filtering, it doesn't need viewing history from other users. That
            makes it transparent — every match can be traced back to shared words — and it works
            for a brand-new talk from day one. The trade-off is that it tends to suggest talks
            close to what you know, so variety has to be designed in.
          </p>
        </Section>

        <Section id="tf-idf" number="02" title="TF-IDF: weighing the words that matter">
          <p>
            <strong>Term Frequency–Inverse Document Frequency</strong> scores how important a word
            is to one talk relative to the whole catalogue. A word used often in one talk but
            rarely elsewhere — say “vulnerability” — gets a high weight. Common words like
            “people” or “idea” appear everywhere, so their weight shrinks towards zero.
          </p>
          <Formula caption="t = term, d = talk, N = number of talks, df(t) = talks containing t">
            tf-idf(t, d) = tf(t, d) × log ( N ⁄ df(t) )
          </Formula>
          <p>
            Each talk becomes a long vector of these weights — one position per word in the
            vocabulary, mostly zeros.
          </p>
        </Section>

        <Section id="cosine" number="03" title="Cosine similarity: measuring the angle">
          <p>
            To compare two talks, we measure the angle between their TF-IDF vectors. Vectors
            pointing in the same direction share the same distinctive vocabulary, regardless of
            how long each description is.
          </p>
          <Formula caption="A · B is the dot product; ‖A‖ and ‖B‖ are vector lengths">
            cos(A, B) = ( A · B ) ⁄ ( ‖A‖ × ‖B‖ )
          </Formula>
          <p>
            Because TF-IDF weights are never negative, the score runs from <strong>0</strong> (no
            shared terms) to <strong>1</strong> (identical direction). On short texts, a score
            around 0.3–0.4 already signals a strong match.
          </p>

          <figure className="rounded-lg border border-border bg-paper p-6 text-base">
            <figcaption className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Toy example · three terms, made-up weights
            </figcaption>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th scope="col" className="py-2 font-medium">Vector</th>
                    <th scope="col" className="py-2 font-mono font-medium">courage</th>
                    <th scope="col" className="py-2 font-mono font-medium">connection</th>
                    <th scope="col" className="py-2 font-mono font-medium">stress</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  <tr className="border-b border-border/60">
                    <th scope="row" className="py-2 font-medium">Talk A</th>
                    <td>0.8</td><td>0.5</td><td>0.0</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2 font-medium">Talk B</th>
                    <td>0.6</td><td>0.4</td><td>0.3</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A · B = 0.48 + 0.20 + 0 = 0.68 · ‖A‖ ≈ 0.943 · ‖B‖ ≈ 0.781 →{" "}
              <span className="font-semibold text-foreground">cos ≈ 0.92</span>
            </p>
          </figure>
        </Section>

        <Section id="pipeline" number="04" title="The pipeline, end to end">
          <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border text-base sm:grid-cols-2 lg:grid-cols-5">
            {PIPELINE.map((step, i) => (
              <li key={step.title} className="bg-card p-5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Step {i + 1}
                </span>
                <h3 className="mt-2 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
          <p>
            The “why this match” notes on the recommendations page come from the final step: the
            terms that contribute most to the dot product between two vectors.
          </p>
        </Section>

        <Section id="integration" number="05" title="Backend integration">
          <p>
            This site is the frontend only. The model runs in a separate Python FastAPI service.
            Until it is connected, every page shows clearly labelled sample data and hand-written
            example recommendations — no scores are computed in the browser.
          </p>
          <div className="overflow-x-auto rounded-lg bg-ink p-5 font-mono text-sm leading-7 text-ink-foreground">
            <p><span className="text-primary">GET</span> /talks</p>
            <p><span className="text-primary">GET</span> /talks/{"{talk_id}"}</p>
            <p><span className="text-primary">GET</span> /recommendations/{"{talk_id}"}?k=5</p>
          </div>
          <p className="text-base text-muted-foreground">
            Set <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">VITE_API_BASE_URL</code>{" "}
            to the service's address and the app switches from sample data to live results.
          </p>
        </Section>

        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-paper p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-3xl font-medium">See it in action</h2>
            <p className="mt-2 text-muted-foreground">
              Explore a sample set of five recommendations with scores and explanations.
            </p>
          </div>
          <Button asChild size="xl">
            <Link to="/recommendations">
              Open recommendations <ArrowRight />
            </Link>
          </Button>
        </div>

        <p className="mt-10 text-sm text-muted-foreground">
          TED Discover is an independent project and is not affiliated with or endorsed by TED
          Conferences, LLC.
        </p>
      </div>
    </>
  );
}
