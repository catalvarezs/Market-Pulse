import { Card } from '@/components/ui/Card';
import { Sparkline } from '@/components/ui/Sparkline';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { formatNumber } from '@/lib/format';
import type { Translation } from '@/lib/i18n';
import type { Indicator, IndicatorSeries } from '@/types/market';

const SHORT_LABEL: Record<string, string> = {
  dolar: 'Dólar',
  euro: 'Euro',
  uf: 'UF',
  utm: 'UTM',
  ipc: 'IPC mensual',
  tpm: 'TPM',
  libra_cobre: 'Cobre',
  imacec: 'Imacec',
  tasa_desempleo: 'Desempleo',
  bitcoin: 'Bitcoin',
};

const PERCENT = new Set(['ipc', 'tpm', 'tasa_desempleo']);
const USD = new Set(['dolar', 'euro', 'uf', 'utm']);

function formatValue(code: string, value: number): string {
  if (PERCENT.has(code)) return `${formatNumber(value, 2)}%`;
  if (code === 'libra_cobre') return `US$ ${formatNumber(value, 2)}`;
  if (code === 'bitcoin') return `US$ ${formatNumber(value, 0)}`;
  if (USD.has(code)) return `$${formatNumber(value, code === 'utm' || code === 'uf' ? 0 : 2)}`;
  return formatNumber(value, 1);
}

export function MacroRibbon({
  t,
  indicators,
  series,
}: {
  t: Translation;
  indicators: Indicator[];
  series: { dolar: IndicatorSeries | null; libra_cobre: IndicatorSeries | null };
}) {
  return (
    <section>
      <SectionHeader title={t.macroTitle} subtitle={t.macroSubtitle} accent="ink" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {indicators.map((ind) => {
          const spark =
            ind.code === 'dolar'
              ? series.dolar
              : ind.code === 'libra_cobre'
                ? series.libra_cobre
                : null;
          return (
            <Card key={ind.code} className="p-4">
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  {SHORT_LABEL[ind.code] ?? ind.name}
                </span>
                {spark && <Sparkline points={spark.points} width={56} height={18} />}
              </div>
              <div className="mt-1.5 text-lg font-semibold tracking-tight text-gray-900">
                {formatValue(ind.code, ind.value)}
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
