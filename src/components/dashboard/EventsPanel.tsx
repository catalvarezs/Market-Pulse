import { ExternalLink, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/utils/cn';
import type { Translation } from '@/lib/i18n';
import type { MarketEvent } from '@/lib/ai/schema';
import type { Sentiment } from '@/types/market';

const sentimentMeta: Record<Sentiment, { icon: typeof Minus; className: string }> = {
  positive: { icon: TrendingUp, className: 'bg-bull-50 text-bull-600' },
  negative: { icon: TrendingDown, className: 'bg-bear-50 text-bear-600' },
  neutral: { icon: Minus, className: 'bg-gray-100 text-gray-500' },
};

function EventCard({ t, e }: { t: Translation; e: MarketEvent }) {
  const meta = sentimentMeta[e.sentiment];
  const Icon = meta.icon;
  return (
    <Card className="flex flex-col p-5 hover:shadow-md">
      <div className="mb-2 flex items-center justify-between">
        <span className={cn('inline-flex items-center rounded-md p-1', meta.className)}>
          <Icon size={16} />
        </span>
        <div className="flex items-center gap-1" title={t.magnitude}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                i < e.magnitude ? 'bg-ink' : 'bg-gray-200',
              )}
            />
          ))}
        </div>
      </div>

      <h3 className="font-semibold leading-snug text-gray-900">{e.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{e.summary}</p>

      {e.impactedSectors.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {e.impactedSectors.map((s, i) => (
            <span
              key={i}
              className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600"
            >
              {s}
            </span>
          ))}
        </div>
      )}

      {e.affectedHoldings.length > 0 && (
        <p className="mt-2 text-xs text-gray-500">
          <span className="font-medium text-gray-700">{t.affects}:</span>{' '}
          {e.affectedHoldings.join(', ')}
        </p>
      )}

      {e.url && (
        <a
          href={e.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gray-400 transition-colors hover:text-gray-900"
        >
          <ExternalLink size={11} /> {e.source ?? t.readSource}
        </a>
      )}
    </Card>
  );
}

export function EventsPanel({ t, events }: { t: Translation; events: MarketEvent[] }) {
  if (events.length === 0) return null;
  return (
    <section>
      <SectionHeader title={t.eventsTitle} subtitle={t.eventsSubtitle} accent="bear" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {events.map((e) => (
          <EventCard key={e.id} t={t} e={e} />
        ))}
      </div>
    </section>
  );
}
