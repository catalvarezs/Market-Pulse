'use client';

import { Activity } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { Language, Translation } from '@/lib/i18n';

export function Header({
  t,
  language,
  onToggleLanguage,
  loading,
}: {
  t: Translation;
  language: Language;
  onToggleLanguage: () => void;
  loading: boolean;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            {loading && (
              <span className="absolute inset-0 animate-pulse rounded-lg bg-bull-500 opacity-40 blur" />
            )}
            <span className="relative block rounded-lg bg-ink p-1.5">
              <Activity
                size={20}
                strokeWidth={2.5}
                className={cn('text-white', loading && 'animate-pulse text-bull-500')}
              />
            </span>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-gray-900">
                {t.appName}
              </span>
              {loading && (
                <span className="hidden animate-fade-in items-center rounded bg-bull-100 px-1.5 py-0.5 text-[10px] font-semibold text-bull-700 sm:inline-flex">
                  {t.live}
                </span>
              )}
            </div>
            <span className="hidden text-xs text-gray-500 sm:block">{t.tagline}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleLanguage}
          className="rounded-md border border-gray-200 px-3 py-1.5 text-xs font-semibold tracking-wider text-gray-600 transition-colors hover:bg-gray-50"
        >
          <span className={language === 'es' ? 'text-ink' : 'text-gray-400'}>ES</span>
          <span className="mx-1 text-gray-300">|</span>
          <span className={language === 'en' ? 'text-ink' : 'text-gray-400'}>EN</span>
        </button>
      </div>
    </header>
  );
}
