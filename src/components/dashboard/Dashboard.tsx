'use client';

import { useCallback, useEffect, useState } from 'react';
import { Activity, AlertCircle, Info, Search } from 'lucide-react';
import { Header } from './Header';
import { MacroRibbon } from './MacroRibbon';
import { MarketPanel } from './MarketPanel';
import { HoldingsPanel } from './HoldingsPanel';
import { MacroOutlookCard } from './MacroOutlookCard';
import { PredictionsPanel } from './PredictionsPanel';
import { EventsPanel } from './EventsPanel';
import { PortfolioImpactPanel } from './PortfolioImpactPanel';
import { Spinner } from '@/components/ui/Spinner';
import { useHoldings } from '@/hooks/useHoldings';
import { findInstrument } from '@/lib/domain/instruments';
import { translations, type Language } from '@/lib/i18n';
import type { AnalysisResult } from '@/lib/ai/schema';
import type { Indicator, IndicatorSeries, StockQuote } from '@/types/market';
import type { IndicatorsResponse, StatusResponse, StocksResponse } from '@/types/api';

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}

export default function Dashboard({ initialIndicators }: { initialIndicators: Indicator[] }) {
  const [language, setLanguage] = useState<Language>('es');
  const t = translations[language];

  const [indicators, setIndicators] = useState<Indicator[]>(initialIndicators);
  const [series, setSeries] = useState<IndicatorsResponse['series']>({
    dolar: null,
    libra_cobre: null,
  });
  const [ipsa, setIpsa] = useState<StockQuote | null>(null);
  const [stocks, setStocks] = useState<StockQuote[]>([]);
  const [aiEnabled, setAiEnabled] = useState<boolean | null>(null);

  const { holdings, add, remove } = useHoldings();

  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load live market context on mount.
  useEffect(() => {
    getJson<StatusResponse>('/api/status')
      .then((s) => setAiEnabled(s.ai))
      .catch(() => setAiEnabled(false));

    getJson<IndicatorsResponse>('/api/indicators')
      .then((d) => {
        if (d.indicators.length) setIndicators(d.indicators);
        setSeries(d.series);
      })
      .catch(() => {});

    getJson<StocksResponse>('/api/stocks')
      .then((d) => {
        setIpsa(d.ipsa);
        setStocks(d.stocks);
      })
      .catch(() => {});
  }, []);

  const handleAnalyze = useCallback(async () => {
    setAnalyzing(true);
    setError(null);
    try {
      const body = {
        language,
        holdings: holdings.map((h) => ({
          label: h.label,
          kind: h.kind,
          sector:
            h.kind === 'stock' && h.symbol
              ? findInstrument(h.symbol)?.sector
              : 'Fondo diversificado',
          amountClp: h.amountClp,
        })),
      };
      const res = await fetch('/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? t.errorAnalysis);
      }
      setAnalysis((await res.json()) as AnalysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorGeneric);
    } finally {
      setAnalyzing(false);
    }
  }, [language, holdings, t.errorAnalysis, t.errorGeneric]);

  const seriesData: { dolar: IndicatorSeries | null; libra_cobre: IndicatorSeries | null } = series;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <Header
        t={t}
        language={language}
        onToggleLanguage={() => setLanguage((p) => (p === 'es' ? 'en' : 'es'))}
        loading={analyzing}
      />

      <main className="mx-auto w-full max-w-7xl flex-grow space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {indicators.length > 0 && (
          <MacroRibbon t={t} indicators={indicators} series={seriesData} />
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MarketPanel t={t} ipsa={ipsa} stocks={stocks} />
          <HoldingsPanel t={t} holdings={holdings} onAdd={add} onRemove={remove} />
        </div>

        {aiEnabled === false && (
          <div className="flex items-start gap-3 rounded-2xl border border-warn-500/30 bg-warn-50 p-4 text-warn-600">
            <Info size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold">{t.aiDisabledTitle}</p>
              <p className="text-sm">{t.aiDisabledDesc}</p>
            </div>
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={analyzing || aiEnabled === false}
            className="inline-flex h-12 min-w-[200px] items-center justify-center gap-2 rounded-xl bg-ink px-8 text-sm font-medium text-white shadow-sm transition-all hover:bg-ink-soft focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {analyzing ? (
              <>
                <Spinner className="h-4 w-4" /> {t.analyzing}
              </>
            ) : (
              <>
                <Search size={18} /> {analysis ? t.reanalyze : t.analyze}
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-3 rounded-2xl border border-bear-100 bg-bear-50 p-4 text-bear-700">
            <AlertCircle size={20} />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {analysis && !analyzing && (
          <div className="space-y-8 animate-fade-in">
            <MacroOutlookCard t={t} result={analysis} />
            {analysis.portfolioImpact && (
              <PortfolioImpactPanel t={t} impact={analysis.portfolioImpact} />
            )}
            <PredictionsPanel t={t} predictions={analysis.predictions} />
            <EventsPanel t={t} events={analysis.events} />
          </div>
        )}

        {!analysis && !analyzing && (
          <div className="py-16 text-center">
            <span className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <Activity size={32} className="text-gray-400" />
            </span>
            <h3 className="mb-2 text-lg font-medium text-gray-900">{t.waitingTitle}</h3>
            <p className="mx-auto max-w-md text-sm text-gray-500">{t.waitingDesc}</p>
          </div>
        )}
      </main>

      <footer className="w-full py-6 text-center">
        <p className="text-[11px] uppercase tracking-widest text-gray-400">
          {t.disclaimerShort} · MarketPulse CL
        </p>
      </footer>
    </div>
  );
}
