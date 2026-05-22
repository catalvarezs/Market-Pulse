import { z } from 'zod';

/**
 * Schema for the AI prediction engine's structured output.
 *
 * Enum values are ASCII/English so the model parses reliably regardless of
 * locale; the UI maps them to localized Spanish labels. Fields use `.catch()`
 * with sane defaults so a single malformed value never discards a whole response.
 */

export const sentimentSchema = z.enum(['positive', 'negative', 'neutral']).catch('neutral');

export const macroRegimeSchema = z
  .enum(['expansion', 'slowdown', 'contraction', 'recovery', 'mixed'])
  .catch('mixed');

export const directionSchema = z.enum(['bullish', 'bearish', 'neutral']).catch('neutral');
export const horizonSchema = z.enum(['short', 'medium', 'long']).catch('medium');
export const outlookSchema = z.enum(['favorable', 'neutral', 'adverse']).catch('neutral');

export const macroOutlookSchema = z.object({
  regime: macroRegimeSchema,
  summary: z.string(),
  keyDrivers: z.array(z.string()).catch([]),
});

export const marketEventSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  sentiment: sentimentSchema,
  impactedSectors: z.array(z.string()).catch([]),
  affectedHoldings: z.array(z.string()).catch([]),
  /** Estimated impact magnitude, 1 (minor) – 5 (major). */
  magnitude: z.coerce.number().min(1).max(5).catch(3),
  source: z.string().optional(),
  url: z.string().optional(),
});

export const predictionSchema = z.object({
  id: z.string(),
  /** Display name, e.g. "SQM-B" or "Risky Norris". */
  instrument: z.string(),
  type: z.enum(['stock', 'fund']).catch('stock'),
  /** Yahoo symbol for stocks. */
  symbol: z.string().optional(),
  sector: z.string(),
  direction: directionSchema,
  /** Model confidence, 0–100. */
  confidence: z.coerce.number().min(0).max(100).catch(50),
  horizon: horizonSchema,
  rationale: z.string(),
  /** Downside risk, 1 (low) – 10 (high). */
  riskScore: z.coerce.number().min(1).max(10).catch(5),
});

export const portfolioImpactSchema = z.object({
  outlook: outlookSchema,
  summary: z.string(),
  recommendations: z.array(z.string()).catch([]),
});

export const analysisCoreSchema = z.object({
  macroOutlook: macroOutlookSchema,
  events: z.array(marketEventSchema).catch([]),
  predictions: z.array(predictionSchema).catch([]),
  portfolioImpact: portfolioImpactSchema.nullable().catch(null),
});

export type MacroRegime = z.infer<typeof macroRegimeSchema>;
export type Direction = z.infer<typeof directionSchema>;
export type Horizon = z.infer<typeof horizonSchema>;
export type MarketEvent = z.infer<typeof marketEventSchema>;
export type Prediction = z.infer<typeof predictionSchema>;
export type PortfolioImpact = z.infer<typeof portfolioImpactSchema>;
export type AnalysisCore = z.infer<typeof analysisCoreSchema>;

/** What the API route returns to the client. */
export interface AnalysisResult extends AnalysisCore {
  generatedAt: string;
  disclaimer: string;
}
