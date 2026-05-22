export function SectionHeader({
  title,
  subtitle,
  accent,
  right,
}: {
  title: string;
  subtitle?: string;
  accent?: 'bull' | 'bear' | 'ink';
  right?: React.ReactNode;
}) {
  const dot =
    accent === 'bull' ? 'bg-bull-500' : accent === 'bear' ? 'bg-bear-500' : 'bg-ink';
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <div className="flex items-center gap-2">
          {accent && <span className={`h-2 w-2 rounded-full ${dot}`} />}
          <h2 className="text-base font-semibold tracking-tight text-gray-900">{title}</h2>
        </div>
        {subtitle && <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}
