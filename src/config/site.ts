/**
 * Single source of truth for brand and business information.
 * Values that are not yet confirmed are `null` — the UI hides them or shows
 * a "準備中" state instead of inventing data.
 */
export const site = {
  name: "CONVERT STUDIO",
  shortName: "CONVERT.",
  tagline: "見られるサイトから、選ばれるサイトへ。",
  description:
    "デザインと集客導線を一体で設計するWeb制作スタジオ。LP制作、店舗・企業サイト制作、リニューアルまで。最短72時間で初稿、制作費49,800円から。",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://convert-studio.pages.dev").replace(/\/$/, ""),
  locale: "ja_JP",

  /** Operator shown in the privacy policy. Set before launch. */
  operator: null as string | null,
  /** Public contact email. Set before launch; never commit a private address you don't want public. */
  email: null as string | null,
  /** Form service endpoint (POST JSON). Empty = form disabled. */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  /** Social accounts. Only list accounts that actually exist. */
  social: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { label: "サービス", href: "/#services" },
  { label: "制作事例", href: "/#works" },
  { label: "料金", href: "/#pricing" },
  { label: "制作の流れ", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const isFormReady = () => site.formEndpoint.startsWith("https://");
