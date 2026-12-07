import Link from "next/link";

/** Persistent disclosure shown at the top of every demo site. */
export function DemoNotice({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <div
      role="note"
      className={`relative z-50 px-4 py-2.5 text-center text-[12px] leading-relaxed ${
        tone === "dark" ? "bg-[#1f2a3a] text-white" : "bg-[#101722] text-white"
      }`}
      style={{ fontFamily: "var(--font-zen), sans-serif", letterSpacing: "0.02em" }}
    >
      このページは CONVERT STUDIO が制作した<strong>架空店舗の制作サンプル</strong>
      です。実在の店舗ではなく、予約ボタンから実際の予約はできません。
      <Link href="/works/" className="ml-2 underline underline-offset-2">
        CONVERT STUDIO に戻る
      </Link>
    </div>
  );
}

export function DemoReserveNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[13px] leading-relaxed opacity-80 ${className}`}>
      ※ サンプルサイトのため、実際の予約は受け付けていません。
    </p>
  );
}
