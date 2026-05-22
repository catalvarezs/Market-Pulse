import { cn } from '@/lib/utils/cn';

type Variant = 'bull' | 'bear' | 'neutral' | 'warn' | 'default';

const variants: Record<Variant, string> = {
  bull: 'bg-bull-50 text-bull-700',
  bear: 'bg-bear-50 text-bear-700',
  neutral: 'bg-gray-100 text-gray-600',
  warn: 'bg-warn-50 text-warn-600',
  default: 'bg-ink text-white',
};

export function Badge({
  variant = 'neutral',
  className,
  children,
}: {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
