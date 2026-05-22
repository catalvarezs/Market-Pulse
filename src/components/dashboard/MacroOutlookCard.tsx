import { BrainCircuit, Sparkles } from 'lucide-react';
import type { Translation } from '@/lib/i18n';
import type { AnalysisResult } from '@/lib/ai/schema';
import { formatTime } from '@/lib/format';

export function MacroOutlookCard({
  t,
  result,
}: {
  t: Translation;
  result: AnalysisResult;
}) {
  const { macroOutlook } = result;
  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink-soft p-6 text-white shadow-lg sm:p-8">
      <div className="pointer-events-none absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-bull-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 -mb-16 -ml-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BrainCircuit className="text-bull-500" size={22} />
            <h2 className="text-lg font-semibold tracking-tight">{t.outlookTitle}</h2>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
            {t.regime[macroOutlook.regime]}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
          {macroOutlook.summary}
        </p>

        {macroOutlook.keyDrivers.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              {t.keyDrivers}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {macroOutlook.keyDrivers.map((d, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-200"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-gray-500">
          <Sparkles size={12} />
          <span>
            {t.updated} {formatTime(result.generatedAt)} · {result.disclaimer}
          </span>
        </div>
      </div>
    </div>
  );
}
