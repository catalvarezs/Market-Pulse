import type { AnalysisResult } from '@/lib/ai/schema';
import type { Indicator, IndicatorSeries, StockQuote } from './market';

export interface IndicatorsResponse {
  indicators: Indicator[];
  series: {
    dolar: IndicatorSeries | null;
    libra_cobre: IndicatorSeries | null;
  };
}

export interface StocksResponse {
  ipsa: StockQuote | null;
  stocks: StockQuote[];
}

export interface StatusResponse {
  ai: boolean;
  bcentral: boolean;
}

export type { AnalysisResult };
