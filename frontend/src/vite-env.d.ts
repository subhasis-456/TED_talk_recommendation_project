/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the FastAPI recommendation service. Unset = bundled sample data. */
  readonly VITE_API_BASE_URL?: string;
}
