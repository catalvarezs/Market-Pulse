import 'server-only';
import { z } from 'zod';

/**
 * Server-only environment configuration.
 *
 * This module imports `server-only`, so any attempt to import it from a Client
 * Component will fail the build. That guarantees secrets never reach the browser
 * bundle — the core security fix versus the previous client-side key injection.
 *
 * All keys are optional: the app degrades gracefully. Macro data and stock quotes
 * work with zero credentials; Gemini and the Banco Central direct API light up
 * when their keys are present.
 */

const emptyToUndefined = (v: unknown) =>
  typeof v === 'string' && v.trim() === '' ? undefined : v;

const envSchema = z.object({
  GEMINI_API_KEY: z.preprocess(emptyToUndefined, z.string().min(1).optional()),
  BCENTRAL_API_USER: z.preprocess(emptyToUndefined, z.string().min(1).optional()),
  BCENTRAL_API_PASS: z.preprocess(emptyToUndefined, z.string().min(1).optional()),
});

const parsed = envSchema.safeParse({
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  BCENTRAL_API_USER: process.env.BCENTRAL_API_USER,
  BCENTRAL_API_PASS: process.env.BCENTRAL_API_PASS,
});

if (!parsed.success) {
  // Misconfigured (e.g. wrong type) — fail loudly on the server only.
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  throw new Error('Invalid environment configuration. Check your .env.local file.');
}

const data = parsed.data;

export const env = {
  gemini: {
    apiKey: data.GEMINI_API_KEY ?? '',
  },
  bcentral: {
    user: data.BCENTRAL_API_USER ?? '',
    pass: data.BCENTRAL_API_PASS ?? '',
  },
} as const;

/** Feature flags derived from which credentials are configured. */
export const features = {
  /** AI news analysis + predictions (requires Gemini key). */
  ai: Boolean(env.gemini.apiKey),
  /** Banco Central de Chile direct BDE API (requires user + pass). */
  bcentral: Boolean(env.bcentral.user && env.bcentral.pass),
} as const;

export type Features = typeof features;
