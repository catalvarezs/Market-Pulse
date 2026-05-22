import 'server-only';
import { z } from 'zod';
import { fetchJson } from '@/lib/utils/http';
import type { Indicator, IndicatorSeries } from '@/types/market';

/**
 * mindicador.cl — free, no-auth Chilean economic indicators (wraps Banco Central
 * data). Used as the always-available baseline for the macro ribbon and trends.
 */

const BASE = 'https://mindicador.cl/api';

/** Indicators we surface in the UI, in display order. */
export const CURATED_CODES = [
  'dolar',
  'euro',
  'uf',
  'utm',
  'ipc',
  'tpm',
  'libra_cobre',
  'imacec',
  'tasa_desempleo',
  'bitcoin',
] as const;

const indicatorObjSchema = z.object({
  codigo: z.string(),
  nombre: z.string(),
  unidad_medida: z.string(),
  fecha: z.string(),
  valor: z.number(),
});

const seriesSchema = z.object({
  codigo: z.string(),
  nombre: z.string(),
  unidad_medida: z.string(),
  serie: z.array(z.object({ fecha: z.string(), valor: z.number() })),
});

/** Latest value for each curated indicator. */
export async function getLatestIndicators(): Promise<Indicator[]> {
  const raw = await fetchJson<Record<string, unknown>>(BASE, { revalidate: 3600 });
  const out: Indicator[] = [];
  for (const code of CURATED_CODES) {
    const parsed = indicatorObjSchema.safeParse(raw[code]);
    if (parsed.success) {
      out.push({
        code: parsed.data.codigo,
        name: parsed.data.nombre,
        unit: parsed.data.unidad_medida,
        value: parsed.data.valor,
        date: parsed.data.fecha,
        source: 'mindicador',
      });
    }
  }
  return out;
}

/** Recent history (≈ last month) for a single indicator, oldest point first. */
export async function getIndicatorSeries(code: string): Promise<IndicatorSeries> {
  const raw = await fetchJson<unknown>(`${BASE}/${encodeURIComponent(code)}`, {
    revalidate: 3600,
  });
  const parsed = seriesSchema.parse(raw);
  return {
    code: parsed.codigo,
    name: parsed.nombre,
    unit: parsed.unidad_medida,
    points: parsed.serie.map((p) => ({ date: p.fecha, value: p.valor })).reverse(),
  };
}
