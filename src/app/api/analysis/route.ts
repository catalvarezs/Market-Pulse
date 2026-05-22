import { NextResponse } from 'next/server';
import { z } from 'zod';
import { features } from '@/lib/config/env';
import { getLatestIndicators } from '@/lib/clients/mindicador';
import { getIpsaIndex } from '@/lib/clients/yahoo';
import { AiUnavailableError, generateMarketIntelligence } from '@/lib/clients/gemini';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const bodySchema = z.object({
  language: z.enum(['es', 'en']).default('es'),
  holdings: z
    .array(
      z.object({
        label: z.string().min(1).max(80),
        kind: z.enum(['fund', 'stock']),
        sector: z.string().max(80).optional(),
        amountClp: z.number().nonnegative().max(1e12).default(0),
      }),
    )
    .max(50)
    .default([]),
});

/**
 * The prediction engine. Gathers the live macro + IPSA context server-side and
 * runs one grounded Gemini call. Secrets never leave the server.
 */
export async function POST(req: Request) {
  if (!features.ai) {
    return NextResponse.json(
      {
        error: 'La IA no está configurada. Agrega GEMINI_API_KEY en .env.local y reinicia.',
        code: 'AI_UNAVAILABLE',
      },
      { status: 503 },
    );
  }

  let body: z.infer<typeof bodySchema>;
  try {
    body = bodySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  try {
    const [indicators, ipsa] = await Promise.all([
      getLatestIndicators().catch(() => []),
      getIpsaIndex().catch(() => null),
    ]);

    const result = await generateMarketIntelligence({
      indicators,
      ipsa,
      holdings: body.holdings,
      language: body.language,
    });

    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof AiUnavailableError) {
      return NextResponse.json({ error: err.message, code: 'AI_UNAVAILABLE' }, { status: 503 });
    }
    console.error('POST /api/analysis failed:', err);
    return NextResponse.json(
      { error: 'No se pudo generar el análisis de mercado. Intenta nuevamente.' },
      { status: 502 },
    );
  }
}
