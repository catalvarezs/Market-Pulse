import 'server-only';
import { z } from 'zod';
import { fetchJson, UpstreamError } from '@/lib/utils/http';
import type { SeriesPoint, StockQuote } from '@/types/market';
import { IPSA_INDEX_SYMBOL, IPSA_UNIVERSE } from '@/lib/domain/instruments';

/**
 * Yahoo Finance chart endpoint (unofficial, no key). Works for the IPSA index
 * (`^IPSA`) and Santiago-listed stocks (`.SN` suffix). The `chart` endpoint does
 * not require a crumb/cookie, unlike `quote`.
 */

const BASE = 'https://query1.finance.yahoo.com/v8/finance/chart';

const chartSchema = z.object({
  chart: z.object({
    result: z
      .array(
        z.object({
          meta: z.object({
            symbol: z.string(),
            currency: z.string().optional(),
            regularMarketPrice: z.number().optional(),
            previousClose: z.number().optional(),
            chartPreviousClose: z.number().optional(),
          }),
          timestamp: z.array(z.number()).optional(),
          indicators: z.object({
            quote: z.array(z.object({ close: z.array(z.number().nullable()).optional() })),
          }),
        }),
      )
      .nullable(),
    error: z.unknown().nullable(),
  }),
});

async function fetchChart(symbol: string): Promise<{
  currency: string;
  price: number;
  previousClose: number;
  history: SeriesPoint[];
}> {
  const url = `${BASE}/${encodeURIComponent(symbol)}?range=1mo&interval=1d`;
  const parsed = chartSchema.parse(await fetchJson<unknown>(url, { revalidate: 900 }));
  const result = parsed.chart.result?.[0];
  if (!result) throw new UpstreamError(`No chart data for ${symbol}`);

  const { meta } = result;
  const closes = result.indicators.quote[0]?.close ?? [];
  const stamps = result.timestamp ?? [];

  const history: SeriesPoint[] = [];
  for (let i = 0; i < stamps.length; i++) {
    const value = closes[i];
    const ts = stamps[i];
    if (typeof value === 'number' && typeof ts === 'number') {
      history.push({ date: new Date(ts * 1000).toISOString().slice(0, 10), value });
    }
  }

  const lastClose = history.at(-1)?.value;
  const price = meta.regularMarketPrice ?? lastClose ?? 0;
  const previousClose =
    meta.previousClose ?? meta.chartPreviousClose ?? history.at(-2)?.value ?? price;

  return { currency: meta.currency ?? 'CLP', price, previousClose, history };
}

function toQuote(
  meta: { symbol: string; name: string; sector: string },
  data: Awaited<ReturnType<typeof fetchChart>>,
): StockQuote {
  const change = data.price - data.previousClose;
  const changePercent = data.previousClose ? (change / data.previousClose) * 100 : 0;
  return {
    symbol: meta.symbol,
    name: meta.name,
    sector: meta.sector,
    currency: data.currency,
    price: data.price,
    previousClose: data.previousClose,
    change,
    changePercent,
    history: data.history,
  };
}

/** The IPSA index quote. */
export async function getIpsaIndex(): Promise<StockQuote> {
  const data = await fetchChart(IPSA_INDEX_SYMBOL);
  return toQuote({ symbol: IPSA_INDEX_SYMBOL, name: 'IPSA', sector: 'Índice' }, data);
}

/** Quotes for the full curated IPSA universe; failed symbols are skipped. */
export async function getUniverseQuotes(): Promise<StockQuote[]> {
  const settled = await Promise.allSettled(
    IPSA_UNIVERSE.map(async (meta) => toQuote(meta, await fetchChart(meta.symbol))),
  );
  return settled
    .filter((r): r is PromiseFulfilledResult<StockQuote> => r.status === 'fulfilled')
    .map((r) => r.value);
}
