import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/utils/cn';
import type { Translation } from '@/lib/i18n';
import type { Direction, Prediction } from '@/lib/ai/schema';

const directionMeta: Record<Direction, { variant: 'bull' | 'bear' | 'neutral'; icon: typeof Minus }> =
  {
    bullish: { variant: 'bull', icon: ArrowUpRight },
    bearish: { variant: 'bear', icon: ArrowDownRight },
    neutral: { variant: 'neutral', icon: Minus },
  };

function riskColor(score: number): string {
  if (score >= 7) return 'text-bear-600';
  if (score >= 4) return 'text-warn-600';
  return 'text-bull-600';
}

function PredictionCard({ t, p }: { t: Translation; p: Prediction }) {
  const meta = directionMeta[p.direction];
  const Icon = meta.icon;
  return (
    <Card className="p-4 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-semibold text-gray-900">{p.instrument}</h3>
            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium uppercase text-gray-500">
              {p.type === 'fund' ? 'fondo' : 'acción'}
            </span>
          </div>
          <p className="truncate text-xs text-gray-500">{p.sector}</p>
        </div>
        <Badge variant={meta.variant}>
          <Icon size={12} /> {t.direction[p.direction]}
        </Badge>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-gray-600">{p.rationale}</p>

      <div className="mt-4 space-y-2">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-gray-500">{t.confidence}</span>
            <span className="font-semibold text-gray-900">{Math.round(p.confidence)}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className={cn(
                'h-full rounded-full',
                meta.variant === 'bull'
                  ? 'bg-bull-500'
                  : meta.variant === 'bear'
                    ? 'bg-bear-500'
                    : 'bg-gray-400',
              )}
              style={{ width: `${Math.min(100, Math.max(0, p.confidence))}%` }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {t.horizon}: <span className="text-gray-700">{t.horizonLabel[p.horizon]}</span>
          </span>
          <span>
            {t.risk}:{' '}
            <span className={cn('font-semibold', riskColor(p.riskScore))}>
              {Math.round(p.riskScore)}/10
            </span>
          </span>
        </div>
      </div>
    </Card>
  );
}

export function PredictionsPanel({ t, predictions }: { t: Translation; predictions: Prediction[] }) {
  if (predictions.length === 0) return null;
  const ranked = [...predictions].sort((a, b) => b.confidence - a.confidence);
  return (
    <section>
      <SectionHeader title={t.predictionsTitle} subtitle={t.predictionsSubtitle} accent="bull" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ranked.map((p) => (
          <PredictionCard key={p.id} t={t} p={p} />
        ))}
      </div>
    </section>
  );
}
