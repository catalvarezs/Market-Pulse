import { TrendingDown, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Sparkline } from '@/components/ui/Sparkline';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { formatNumber, formatPercent } from '@/lib/format';
import { cn } from '@/lib/utils/cn';
import type { Translation } from '@/lib/i18n';
import type { StockQuote } from '@/types/market';

function StockRow({ q }: { q: StockQuote }) {
  const up = q.changePercent >= 0;
  return (
    <li className="flex items-center gap-3 py-2.5">
      <Sparkline points={q.history} width={56} height={22} className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">{q.name}</p>
        <p className="truncate text-xs text-gray-500">{q.sector}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-gray-900">{formatNumber(q.price, 1)}</p>
        <p
          className={cn(
            'flex items-center justify-end gap-0.5 text-xs font-medium',
            up ? 'text-bull-600' : 'text-bear-600',
          )}
        >
          {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {formatPercent(q.changePercent)}
        </p>
      </div>
    </li>
  );
}

export function MarketPanel({
  t,
  ipsa,
  stocks,
}: {
  t: Translation;
  ipsa: StockQuote | null;
  stocks: StockQuote[];
}) {
  const sorted = [...stocks].sort((a, b) => b.changePercent - a.changePercent);
  const gainers = sorted.slice(0, 4);
  const losers = sorted.slice(-4).reverse();
  const ipsaUp = (ipsa?.changePercent ?? 0) >= 0;

  return (
    <Card className="p-5">
      <SectionHeader
        title={t.marketTitle}
        accent="ink"
        right={
          ipsa && (
            <div className="text-right">
              <span className="text-lg font-semibold tracking-tight text-gray-900">
                {formatNumber(ipsa.price, 0)}
              </span>
              <span
                className={cn(
                  'ml-2 text-sm font-medium',
                  ipsaUp ? 'text-bull-600' : 'text-bear-600',
                )}
              >
                {formatPercent(ipsa.changePercent)}
              </span>
            </div>
          )
        }
      />

      {stocks.length === 0 ? (
        <p className="py-6 text-center text-sm text-gray-400">{t.noStocks}</p>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-bull-600">
              <TrendingUp size={13} /> {t.topGainers}
            </p>
            <ul className="divide-y divide-gray-100">
              {gainers.map((q) => (
                <StockRow key={q.symbol} q={q} />
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-bear-600">
              <TrendingDown size={13} /> {t.topLosers}
            </p>
            <ul className="divide-y divide-gray-100">
              {losers.map((q) => (
                <StockRow key={q.symbol} q={q} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </Card>
  );
}
