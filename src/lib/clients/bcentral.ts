import 'server-only';
import { z } from 'zod';
import { fetchJson, UpstreamError } from '@/lib/utils/http';
import { env, features } from '@/lib/config/env';
import type { IndicatorSeries } from '@/types/market';

/**
 * Banco Central de Chile — Base de Datos Estadísticos (BDE) REST API.
 * https://si3.bcentral.cl/estadisticas/Principal1/Web_Services/doc_es.htm
 *
 * Requires free registration (user + password). When unavailable we fall back to
 * mindicador.cl. This client is generic: pass any BCCh series code.
 */

const BASE = 'https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx';

/** Well-known series codes. The official IPSA series can be added here once confirmed. */
export const BCENTRAL_SERIES = {
  /** Dólar observado (diario). */
  USD_CLP_OBSERVADO: 'F073.TCO.PRE.Z.D',
  /** UF (diaria). */
  UF: 'F073.UFF.PRE.Z.D',
} as const;

const responseSchema = z.object({
  Codigo: z.union([z.string(), z.number()]).optional(),
  Series: z
    .object({
      descripEsp: z.string().optional(),
      Obs: z.array(
        z.object({
          indexDateString: z.string(),
          value: z.string(),
          statusCode: z.string().optional(),
        }),
      ),
    })
    .optional(),
});

function fmt(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Fetch a BCCh statistical series within a date window (defaults to last 60 days).
 * Returns points oldest-first. Throws if credentials are not configured.
 */
export async function getSeries(
  code: string,
  opts: { firstDate?: string; lastDate?: string } = {},
): Promise<IndicatorSeries> {
  if (!features.bcentral) {
    throw new UpstreamError('Banco Central credentials not configured');
  }

  const last = opts.lastDate ?? fmt(new Date());
  const first = opts.firstDate ?? fmt(new Date(Date.now() - 60 * 24 * 60 * 60 * 1000));

  const params = new URLSearchParams({
    user: env.bcentral.user,
    pass: env.bcentral.pass,
    firstdate: first,
    lastdate: last,
    timeseries: code,
    function: 'GetSeries',
  });

  const parsed = responseSchema.parse(await fetchJson<unknown>(`${BASE}?${params}`, {
    revalidate: 3600,
  }));

  const series = parsed.Series;
  if (!series) throw new UpstreamError(`No series returned for ${code}`);

  const points = series.Obs.map((o) => ({ date: o.indexDateString, value: Number(o.value) }))
    .filter((p) => Number.isFinite(p.value))
    .reverse();

  return { code, name: series.descripEsp ?? code, unit: '', points };
}
