/** Market sentiment shared across news and predictions. */
export type Sentiment = 'positive' | 'negative' | 'neutral';

/** A single macroeconomic indicator reading (latest value). */
export interface Indicator {
  /** Canonical code, e.g. `dolar`, `uf`, `libra_cobre`. */
  code: string;
  name: string;
  unit: string;
  value: number;
  /** ISO date of the reading. */
  date: string;
  /** Source of the reading. */
  source: 'mindicador' | 'bcentral';
}

/** A single point in a time series. */
export interface SeriesPoint {
  date: string;
  value: number;
}

/** A macro indicator with recent history (for sparklines / trend charts). */
export interface IndicatorSeries {
  code: string;
  name: string;
  unit: string;
  points: SeriesPoint[];
}

/** A real-time-ish stock or index quote (Yahoo Finance, unofficial). */
export interface StockQuote {
  /** Yahoo symbol, e.g. `SQM-B.SN` or `^IPSA`. */
  symbol: string;
  name: string;
  sector: string;
  currency: string;
  price: number;
  previousClose: number;
  change: number;
  changePercent: number;
  /** Recent daily closes, oldest first. */
  history: SeriesPoint[];
}

/** A news headline analyzed for market relevance. */
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  sentiment: Sentiment;
  source: string;
  url?: string;
  publishedAt?: string;
}
