/**
 * SAMPLE RECOMMENDATIONS — illustrative, hand-authored examples of what the
 * recommendation service returns. Nothing here is computed: the scores and
 * shared terms were written by hand to demonstrate the interface. The live
 * FastAPI backend will provide real TF-IDF / cosine-similarity results.
 */
export interface SampleRecommendationEntry {
  talkId: string;
  similarity: number;
  sharedTerms: string[];
  explanation: string;
}

export const SAMPLE_RECOMMENDATIONS: Record<string, SampleRecommendationEntry[]> = {
  "brene-brown-the-power-of-vulnerability": [
    {
      talkId: "susan-cain-the-power-of-introverts",
      similarity: 0.42,
      sharedTerms: ["psychology", "connection", "communication", "power"],
      explanation:
        "Both talks reframe a trait people often hide — vulnerability, introversion — as a quiet source of strength in how we connect with others.",
    },
    {
      talkId: "robert-waldinger-what-makes-a-good-life",
      similarity: 0.37,
      sharedTerms: ["relationships", "belonging", "happiness", "life"],
      explanation:
        "Strong overlap around human connection: Waldinger's research on relationships echoes Brown's focus on belonging and wholehearted living.",
    },
    {
      talkId: "kelly-mcgonigal-how-to-make-stress-your-friend",
      similarity: 0.31,
      sharedTerms: ["psychology", "courage", "reaching out", "resilience"],
      explanation:
        "Shares a psychology vocabulary of resilience and reaching out to others, framing difficult feelings as something to lean into.",
    },
    {
      talkId: "amy-cuddy-your-body-language-may-shape-who-you-are",
      similarity: 0.27,
      sharedTerms: ["psychology", "confidence", "communication"],
      explanation:
        "Both are research-led psychology talks about how we present ourselves and the confidence that comes from accepting who we are.",
    },
    {
      talkId: "elizabeth-gilbert-your-elusive-creative-genius",
      similarity: 0.22,
      sharedTerms: ["fear", "shame", "pressure"],
      explanation:
        "A lighter match on emotional language — fear, pressure and self-judgement — applied to creative work rather than relationships.",
    },
  ],
  "ken-robinson-do-schools-kill-creativity": [
    {
      talkId: "angela-lee-duckworth-grit",
      similarity: 0.39,
      sharedTerms: ["education", "children", "teacher", "success"],
      explanation:
        "Both examine what schools reward and what truly helps children succeed — creativity for Robinson, grit for Duckworth.",
    },
    {
      talkId: "elizabeth-gilbert-your-elusive-creative-genius",
      similarity: 0.35,
      sharedTerms: ["creativity", "genius", "imagination"],
      explanation:
        "Strong overlap on the creativity theme, exploring where creative ability comes from and how we treat it.",
    },
    {
      talkId: "susan-cain-the-power-of-introverts",
      similarity: 0.26,
      sharedTerms: ["schools", "talents", "creativity"],
      explanation:
        "Shares a critique of how schools are designed, arguing that certain talents and temperaments are undervalued.",
    },
    {
      talkId: "dan-pink-the-puzzle-of-motivation",
      similarity: 0.21,
      sharedTerms: ["creative", "system", "rewards"],
      explanation:
        "Both question systems — schools, workplaces — built on outdated assumptions about what drives creative people.",
    },
    {
      talkId: "chimamanda-ngozi-adichie-the-danger-of-a-single-story",
      similarity: 0.16,
      sharedTerms: ["stories", "children", "imagination"],
      explanation:
        "A lighter match on storytelling and childhood imagination, approached from a literary and cultural angle.",
    },
  ],
  "fei-fei-li-how-we-teach-computers-to-understand-pictures": [
    {
      talkId: "sam-harris-can-we-build-ai-without-losing-control",
      similarity: 0.41,
      sharedTerms: ["artificial intelligence", "machines", "technology"],
      explanation:
        "The closest match on AI vocabulary: where Li explains how machines learn to see, Harris asks where increasingly capable machines may lead.",
    },
    {
      talkId: "hans-rosling-the-best-stats-youve-ever-seen",
      similarity: 0.27,
      sharedTerms: ["data", "visualisations", "science"],
      explanation:
        "Both talks are about learning from large datasets — labelled images for Li, global statistics for Rosling.",
    },
    {
      talkId: "bill-gates-the-next-outbreak-were-not-ready",
      similarity: 0.2,
      sharedTerms: ["science", "tools", "systems"],
      explanation:
        "Shares science and systems language, focused on building tools at a global scale.",
    },
    {
      talkId: "matt-walker-sleep-is-your-superpower",
      similarity: 0.17,
      sharedTerms: ["brain", "scientist", "learn"],
      explanation:
        "A lighter match through research vocabulary about the brain and how learning happens.",
    },
    {
      talkId: "tim-urban-inside-the-mind-of-a-master-procrastinator",
      similarity: 0.12,
      sharedTerms: ["brain", "mind"],
      explanation:
        "The weakest of the five: a loose connection through words about the mind and brain, from a very different, humorous angle.",
    },
  ],
};

/** Seeds that have bundled sample recommendations, in display order. */
export const SAMPLE_SEED_IDS = Object.keys(SAMPLE_RECOMMENDATIONS);

export const DEFAULT_SAMPLE_SEED_ID = "brene-brown-the-power-of-vulnerability";
