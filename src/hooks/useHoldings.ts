'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Holding } from '@/types/portfolio';

const STORAGE_KEY = 'marketpulse.holdings.v1';

export function useHoldings() {
  const { value: holdings, setValue, hydrated } = useLocalStorage<Holding[]>(STORAGE_KEY, []);

  const add = useCallback(
    (holding: Omit<Holding, 'id'>) => {
      setValue((prev) => [...prev, { ...holding, id: crypto.randomUUID() }]);
    },
    [setValue],
  );

  const remove = useCallback(
    (id: string) => {
      setValue((prev) => prev.filter((h) => h.id !== id));
    },
    [setValue],
  );

  return { holdings, add, remove, hydrated } as const;
}
