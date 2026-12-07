export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-current/25 px-2.5 py-1 text-xs font-medium leading-none ${className}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      架空店舗の制作サンプル
    </span>
  );
}
