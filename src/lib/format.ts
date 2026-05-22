const CL = 'es-CL';

/** Format a number with Chilean grouping (e.g. 1.234,56). */
export function formatNumber(value: number, maxFractionDigits = 2): string {
  return new Intl.NumberFormat(CL, { maximumFractionDigits: maxFractionDigits }).format(value);
}

/** Format a CLP amount, e.g. $1.234.567. */
export function formatClp(value: number): string {
  return new Intl.NumberFormat(CL, {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value);
}

/** Format a signed percentage, e.g. +1,23% / -0,45%. */
export function formatPercent(value: number, fractionDigits = 2): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNumber(value, fractionDigits)}%`;
}

/** Compact, human date from an ISO or dd-mm-yyyy string. */
export function formatDate(input: string): string {
  // mindicador / BCCh sometimes return dd-mm-yyyy
  const ddmmyyyy = /^(\d{2})-(\d{2})-(\d{4})$/.exec(input);
  const date = ddmmyyyy
    ? new Date(Number(ddmmyyyy[3]), Number(ddmmyyyy[2]) - 1, Number(ddmmyyyy[1]))
    : new Date(input);
  if (Number.isNaN(date.getTime())) return input;
  return new Intl.DateTimeFormat(CL, { day: '2-digit', month: 'short' }).format(date);
}

/** Time-of-day for "updated at" labels. */
export function formatTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(CL, { hour: '2-digit', minute: '2-digit' }).format(date);
}
