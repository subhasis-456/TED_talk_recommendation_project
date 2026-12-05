import { SAMPLE_RECOMMENDATIONS } from "@/data/sample-recommendations";
import { SAMPLE_TALKS } from "@/data/sample-talks";

import type { DataSource, LoginRequest, LoginResponse, RecommendationResult, Talk } from "./types";

/**
 * Data access layer.
 *
 * Without VITE_API_BASE_URL every call resolves from bundled SAMPLE data.
 * Set VITE_API_BASE_URL (e.g. http://localhost:8000) to call a FastAPI
 * service instead. Expected endpoints:
 *   GET /talks                          -> Talk[]
 *   GET /talks/{talk_id}                -> Talk            (404 when unknown)
 *   GET /recommendations/{talk_id}?k=5  -> RecommendationResult (isSample: false)
 *   POST /auth/login {email, password}  -> LoginResponse   (401 when credentials are wrong)
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "");

export const DATA_SOURCE: DataSource = API_BASE_URL ? "api" : "sample";

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

/** Thrown by login() while no backend is configured (sample mode). */
export class BackendNotConnectedError extends Error {
  constructor() {
    super("Sign-in needs the recommendation API to be connected.");
    this.name = "BackendNotConnectedError";
  }
}

export class InvalidCredentialsError extends Error {
  constructor() {
    super("Incorrect email or password.");
    this.name = "InvalidCredentialsError";
  }
}

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, { headers: { Accept: "application/json" } });
  if (res.status === 404) throw new NotFoundError(`Not found: ${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status}) for ${path}`);
  return (await res.json()) as T;
}

export async function getTalks(): Promise<Talk[]> {
  if (API_BASE_URL) return request<Talk[]>("/talks");
  return SAMPLE_TALKS;
}

export async function getTalk(talkId: string): Promise<Talk> {
  if (API_BASE_URL) return request<Talk>(`/talks/${encodeURIComponent(talkId)}`);
  const talk = SAMPLE_TALKS.find((t) => t.id === talkId);
  if (!talk) throw new NotFoundError(`No talk with id "${talkId}"`);
  return talk;
}

/**
 * Returns up to `k` recommendations for a seed talk, or `null` when sample
 * mode has no bundled example for that seed.
 */
export async function getRecommendations(
  talkId: string,
  k = 5,
): Promise<RecommendationResult | null> {
  if (API_BASE_URL) {
    return request<RecommendationResult>(
      `/recommendations/${encodeURIComponent(talkId)}?k=${k}`,
    );
  }

  const seed = await getTalk(talkId);
  const entries = SAMPLE_RECOMMENDATIONS[talkId];
  if (!entries) return null;

  const items = entries.slice(0, k).flatMap((entry) => {
    const talk = SAMPLE_TALKS.find((t) => t.id === entry.talkId);
    return talk ? [{ ...entry, talk }] : [];
  });

  return { seed, items, isSample: true };
}

/** Signs in against the FastAPI backend. There is no sample-mode login. */
export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  if (!API_BASE_URL) throw new BackendNotConnectedError();
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(credentials),
  });
  if (res.status === 401 || res.status === 400) throw new InvalidCredentialsError();
  if (!res.ok) throw new Error(`Sign-in failed (${res.status})`);
  return (await res.json()) as LoginResponse;
}
