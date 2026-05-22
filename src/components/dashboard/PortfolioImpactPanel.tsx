import { Check, ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Translation } from '@/lib/i18n';
import type { PortfolioImpact } from '@/lib/ai/schema';

const outlookMeta = {
  favorable: { icon: ShieldCheck, className: 'text-bull-600' },
  neutral: { icon: ShieldQuestion, className: 'text-gray-500' },
  adverse: { icon: ShieldAlert, className: 'text-bear-600' },
} as const;

export function PortfolioImpactPanel({
  t,
  impact,
}: {
  t: Translation;
  impact: PortfolioImpact;
}) {
  const meta = outlookMeta[impact.outlook];
  const Icon = meta.icon;
  return (
    <Card className="p-5">
      <SectionHeader
        title={t.portfolioImpactTitle}
        accent="ink"
        right={
          <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${meta.className}`}>
            <Icon size={18} /> {t.outlook[impact.outlook]}
          </span>
        }
      />
      <p className="text-sm leading-relaxed text-gray-600">{impact.summary}</p>

      {impact.recommendations.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {t.recommendations}
          </p>
          <ul className="mt-2 space-y-2">
            {impact.recommendations.map((r, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700">
                <Check size={16} className="mt-0.5 shrink-0 text-bull-600" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
