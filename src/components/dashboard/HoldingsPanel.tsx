'use client';

import { useState } from 'react';
import { Plus, Trash2, Wallet } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { formatClp } from '@/lib/format';
import type { Translation } from '@/lib/i18n';
import type { Holding, HoldingKind } from '@/types/portfolio';
import { FINTUAL_FUNDS, IPSA_UNIVERSE } from '@/lib/domain/instruments';

export function HoldingsPanel({
  t,
  holdings,
  onAdd,
  onRemove,
}: {
  t: Translation;
  holdings: Holding[];
  onAdd: (h: Omit<Holding, 'id'>) => void;
  onRemove: (id: string) => void;
}) {
  const [kind, setKind] = useState<HoldingKind>('fund');
  const [selected, setSelected] = useState('');
  const [amount, setAmount] = useState('');

  const total = holdings.reduce((s, h) => s + h.amountClp, 0);

  function handleAdd() {
    const amountClp = Number(amount);
    if (!selected || !Number.isFinite(amountClp) || amountClp <= 0) return;

    if (kind === 'fund') {
      const fund = FINTUAL_FUNDS.find((f) => f.id === selected);
      if (!fund) return;
      onAdd({ kind: 'fund', label: fund.name, fundId: fund.id, amountClp });
    } else {
      const stock = IPSA_UNIVERSE.find((s) => s.symbol === selected);
      if (!stock) return;
      onAdd({ kind: 'stock', label: stock.name, symbol: stock.symbol, amountClp });
    }
    setSelected('');
    setAmount('');
  }

  const selectClass =
    'w-full appearance-none rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm transition-colors hover:border-gray-300 focus:border-transparent focus:ring-2 focus:ring-ink';

  return (
    <Card className="p-5">
      <SectionHeader title={t.holdingsTitle} subtitle={t.holdingsHint} accent="ink" />

      <div className="mb-3 inline-flex rounded-xl bg-gray-100 p-1">
        {(['fund', 'stock'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setKind(k);
              setSelected('');
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              kind === k ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {k === 'fund' ? t.addFund : t.addStock}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className={`${selectClass} flex-1`}
        >
          <option value="">{kind === 'fund' ? t.selectFund : t.selectStock}</option>
          {kind === 'fund'
            ? FINTUAL_FUNDS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} · {f.profile}
                </option>
              ))
            : IPSA_UNIVERSE.map((s) => (
                <option key={s.symbol} value={s.symbol}>
                  {s.name} · {s.sector}
                </option>
              ))}
        </select>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={t.amountClp}
          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm transition-colors hover:border-gray-300 focus:border-transparent focus:ring-2 focus:ring-ink sm:w-40"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!selected || !amount}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink-soft disabled:opacity-50"
        >
          <Plus size={16} /> {t.add}
        </button>
      </div>

      <ul className="mt-4 divide-y divide-gray-100">
        {holdings.length === 0 ? (
          <li className="flex items-center gap-2 py-6 text-center text-sm text-gray-400">
            <Wallet size={16} className="mx-auto" /> {t.emptyHoldings}
          </li>
        ) : (
          holdings.map((h) => (
            <li key={h.id} className="flex items-center justify-between py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">{h.label}</p>
                <p className="text-xs text-gray-500">
                  {h.kind === 'fund' ? 'Fondo Fintual' : 'Acción IPSA'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-900">{formatClp(h.amountClp)}</span>
                <button
                  type="button"
                  onClick={() => onRemove(h.id)}
                  aria-label={t.remove}
                  className="text-gray-300 transition-colors hover:text-bear-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))
        )}
      </ul>

      {holdings.length > 0 && (
        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
            {t.totalInvested}
          </span>
          <span className="text-base font-semibold text-gray-900">{formatClp(total)}</span>
        </div>
      )}
    </Card>
  );
}
