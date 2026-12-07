import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "inverse" | "ghost-dark";

const styles: Record<Variant, string> = {
  primary: "bg-signal text-white hover:bg-signal-dark",
  secondary: "border border-ink/20 text-ink hover:border-ink bg-transparent",
  inverse: "bg-white text-ink hover:bg-paper",
  "ghost-dark": "border border-white/25 text-white hover:border-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-[var(--radius-control)] px-6 text-[15px] font-bold tracking-[0.04em] transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-[var(--ease-out-quart)] group-hover:translate-x-1"
          strokeWidth={2.25}
        />
      )}
    </Link>
  );
}
