import 'server-only';
import { GoogleGenAI } from '@google/genai';
import { env, features } from '@/lib/config/env';
import { analysisCoreSchema, type AnalysisResult } from '@/lib/ai/schema';
import {
  buildAnalysisPrompt,
  DISCLAIMER,
  SYSTEM_INSTRUCTION,
  type AnalysisContext,
} from '@/lib/ai/prompt';

/** Thrown when the Gemini key is not configured. */
export class AiUnavailableError extends Error {
  constructor(message = 'AI features require a Gemini API key') {
    super(message);
    this.name = 'AiUnavailableError';
  }
}

/** Extract a JSON object from a model response that may include prose or fences. */
function extractJson(text: string): unknown {
  const cleaned = text
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  const slice = start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned;
  return JSON.parse(slice);
}

type GroundingChunk = { web?: { uri?: string } };

/**
 * Single grounded Gemini call that returns the full market-intelligence payload:
 * macro outlook, news→impact events, ranked predictions, and portfolio impact.
 */
export async function generateMarketIntelligence(ctx: AnalysisContext): Promise<AnalysisResult> {
  if (!features.ai) throw new AiUnavailableError();

  const ai = new GoogleGenAI({ apiKey: env.gemini.apiKey });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: buildAnalysisPrompt(ctx),
    config: {
      tools: [{ googleSearch: {} }],
      systemInstruction: SYSTEM_INSTRUCTION[ctx.language],
      temperature: 0.4,
    },
  });

  const text = response.text;
  if (!text) throw new Error('Empty response from Gemini');

  const core = analysisCoreSchema.parse(extractJson(text));

  // Backfill missing event source URLs from grounding metadata.
  const chunks = (response.candidates?.[0]?.groundingMetadata?.groundingChunks ??
    []) as GroundingChunk[];
  const events = core.events.map((e, i) => ({
    ...e,
    url: e.url || chunks[i]?.web?.uri,
  }));

  return {
    ...core,
    events,
    generatedAt: new Date().toISOString(),
    disclaimer: DISCLAIMER[ctx.language],
  };
}
