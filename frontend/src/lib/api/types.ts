/**
 * Shared data contracts. These mirror the JSON a Python FastAPI recommendation
 * service is expected to return, so swapping sample data for the real API only
 * touches src/lib/api/client.ts.
 */

export type Topic =
  | "Education"
  | "Creativity"
  | "Psychology"
  | "Leadership"
  | "Business"
  | "Communication"
  | "Happiness"
  | "Health"
  | "Science"
  | "Technology"
  | "AI"
  | "Data"
  | "Society"
  | "Climate"
  | "Productivity";

export type ThumbTone = "red" | "ink" | "ochre" | "clay" | "sage" | "sky";

export interface Talk {
  /** URL-safe identifier, e.g. "brene-brown-the-power-of-vulnerability". */
  id: string;
  title: string;
  speaker: string;
  /** Short speaker descriptor, e.g. "Research professor". */
  speakerRole: string;
  year: number;
  /** Approximate running time in minutes. */
  durationMinutes: number;
  topics: Topic[];
  description: string;
  /** Canonical TED.com URL for the talk. */
  tedUrl: string;
  /** Visual tone for the placeholder thumbnail (frontend-only). */
  tone: ThumbTone;
}

export interface Recommendation {
  talk: Talk;
  /** Cosine similarity between the seed and this talk, 0–1. */
  similarity: number;
  /** Terms that contributed most to the similarity score. */
  sharedTerms: string[];
  /** Human-readable reason for the match. */
  explanation: string;
}

export interface RecommendationResult {
  seed: Talk;
  items: Recommendation[];
  /** True when the result comes from bundled illustrative sample data. */
  isSample: boolean;
}

export type DataSource = "sample" | "api";

export interface LoginRequest {
  email: string;
  password: string;
}

/** Expected FastAPI response for POST /auth/login (OAuth2-style bearer token). */
export interface LoginResponse {
  access_token: string;
  token_type: string;
}
