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

  operator: "大貫優",
  email: "its.yuu.ohnuki@gmail.com",
  privacyEffectiveDate: "2026-12-08",
  /** Public Formspree endpoint. An explicit empty build variable disables the form. */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "https://formspree.io/f/xdezkkdv",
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

export const isFormReady = () =>
  /^https:\/\/formspree\.io\/f\/[a-z\d]+\/?$/i.test(site.formEndpoint);
export const contactLabel = isFormReady() ? "無料で相談する" : "お問い合わせ先を見る";
