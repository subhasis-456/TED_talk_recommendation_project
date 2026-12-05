/** Stores the bearer token returned by the FastAPI login endpoint (browser only). */
const KEY = "ted-discover.access-token";

export function saveAccessToken(token: string) {
  try {
    window.localStorage.setItem(KEY, token);
  } catch {
    // Storage can be unavailable (private mode); sign-in still succeeds for this page view.
  }
}

export function readAccessToken(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
