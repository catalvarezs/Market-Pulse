import type { SeriesPoint } from '@/types/market';

/** Minimal dependency-free SVG sparkline. Color reflects net direction. */
export function Sparkline({
  points,
  width = 96,
  height = 28,
  className,
}: {
  points: SeriesPoint[];
  width?: number;
  height?: number;
  className?: string;
}) {
  const values = points.map((p) => p.value).filter((v) => Number.isFinite(v));
  if (values.length < 2) return <div style={{ width, height }} className={className} />;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = width / (values.length - 1);

  const path = values
    .map((v, i) => {
      const x = i * stepX;
      const y = height - ((v - min) / range) * height;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const rising = (values.at(-1) ?? 0) >= (values[0] ?? 0);
  const stroke = rising ? '#059669' : '#e11d48';

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={path} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}
