import { describe, expect, it } from "vitest";

import { SAMPLE_RECOMMENDATIONS } from "@/data/sample-recommendations";
import { SAMPLE_TALKS } from "@/data/sample-talks";
import { getRecommendations } from "@/lib/api/client";
import { filterTalks } from "@/lib/filter-talks";

describe("Explore filters", () => {
  it("matches speaker names case-insensitively", () => {
    const ids = filterTalks(SAMPLE_TALKS, { q: "brené" }).map((t) => t.id);
    expect(ids).toEqual(["brene-brown-the-power-of-vulnerability"]);
  });

  it("narrows to talks tagged with the selected topic", () => {
    const results = filterTalks(SAMPLE_TALKS, { topic: "AI" });
    expect(results.map((t) => t.id).sort()).toEqual([
      "fei-fei-li-how-we-teach-computers-to-understand-pictures",
      "sam-harris-can-we-build-ai-without-losing-control",
    ]);
  });

  it("returns nothing when no talk matches", () => {
    expect(filterTalks(SAMPLE_TALKS, { q: "zzzz-no-match" })).toHaveLength(0);
  });
});

describe("Sample recommendations", () => {
  it("every sample seed shows exactly five recommendations, all real catalogue talks", async () => {
    for (const seedId of Object.keys(SAMPLE_RECOMMENDATIONS)) {
      const result = await getRecommendations(seedId, 5);
      expect(result?.isSample).toBe(true);
      expect(result?.items).toHaveLength(5);
      expect(result?.items.some((r) => r.talk.id === seedId)).toBe(false);
    }
  });

  it("returns no sample result for talks without bundled examples", async () => {
    expect(await getRecommendations("julian-treasure-how-to-speak-so-that-people-want-to-listen")).toBeNull();
  });
});
