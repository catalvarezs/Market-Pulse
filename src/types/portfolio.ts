/**
 * The user's manually-entered holdings. We deliberately do NOT store Fintual
 * login credentials; the user types in what they hold. Persisted client-side
 * (localStorage) only.
 */

export type HoldingKind = 'fund' | 'stock';

export interface Holding {
  /** Stable client-generated id. */
  id: string;
  kind: HoldingKind;
  /** Display label, e.g. "Risky Norris" or "SQM-B". */
  label: string;
  /** For stocks: the Yahoo symbol used to fetch quotes. */
  symbol?: string;
  /** For funds: the Fintual fund id. */
  fundId?: string;
  /** Approximate invested amount in CLP (used for weighting impact). */
  amountClp: number;
}
