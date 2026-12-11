/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_INQUIRY_API_URL?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  /** Optional real fallback address shown if online submission fails. Never shown if unset. */
  readonly VITE_CONTACT_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
