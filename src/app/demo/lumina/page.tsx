import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { DemoNotice, DemoReserveNote } from "@/components/portfolio/DemoNotice";

/* eslint-disable @next/next/no-img-element -- static export, images are pre-optimized WebP */

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUMINA FITNESS（架空店舗の制作サンプル）",
  description:
    "CONVERT STUDIOによる架空の女性向けフィットネススタジオの制作サンプル。実在の店舗ではありません。",
  robots: { index: false, follow: true },
};

const clay = "#8A6A52";
const ink = "#3B332D";

const worries = [
  {
    q: "運動は久しぶり。ついていけるか不安です。",
    a: "すべてのクラスに初心者向けの強度を用意しています。インストラクターが一人ひとりの動きを見ながら調整します。",
  },
  {
    q: "何を持っていけばいいですか？",
    a: "動きやすい服装だけで大丈夫です。マット、タオル、お水はスタジオでご用意しています。",
  },
  {
    q: "勧誘されませんか？",
    a: "体験のあとに入会をお願いすることはありません。ご案内は、ご希望の方にだけお渡しします。",
  },
];

const classes = [
  {
    en: "Reformer Pilates",
    jp: "リフォーマーピラティス",
    level: "はじめての方向け",
    body: "マシンが動きを支えてくれるので、体の使い方を自然に覚えられます。",
  },
  {
    en: "Slow Stretch",
    jp: "スローストレッチ",
    level: "どなたでも",
    body: "呼吸に合わせてゆっくり伸ばす45分。仕事帰りのリセットに。",
  },
  {
    en: "Body Balance",
    jp: "ボディバランス",
    level: "慣れてきた方向け",
    body: "体幹を中心に、姿勢を整えるための筋力をつけていきます。",
  },
];

const steps = ["クラスを選ぶ", "日時を選ぶ", "予約を確定する"];

function Reserve({ className = "" }: { className?: string }) {
  return (
    <a
      href="#reserve"
      className={`inline-flex min-h-13 items-center justify-center rounded-full px-8 text-[15px] font-bold text-white transition-opacity hover:opacity-90 ${className}`}
      style={{ background: clay }}
    >
      体験レッスンを予約する
    </a>
  );
}

export default function LuminaDemo() {
  const serif = { fontFamily: "var(--font-cormorant), serif" } as const;
  return (
    <div
      className={`${cormorant.variable} min-h-screen bg-[#FAF7F2] pb-20 md:pb-0`}
      style={{ color: ink }}
    >
      <DemoNotice tone="light" />
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95">
        <div className="mx-auto flex min-h-16 max-w-[1200px] flex-wrap items-center justify-between gap-x-4 px-5 md:px-10">
          <a href="#top" className="text-[26px] tracking-[0.2em]" style={serif}>
            LUMINA
          </a>
          <nav
            aria-label="サンプルサイトのナビゲーション"
            className="flex w-full flex-wrap items-center gap-x-4 text-sm md:w-auto md:gap-x-8"
          >
            <a href="#first" className="inline-flex min-h-10 items-center hover:opacity-70">
              はじめての方へ
            </a>
            <a href="#classes" className="inline-flex min-h-10 items-center hover:opacity-70">
              クラス
            </a>
            <a href="#price" className="inline-flex min-h-10 items-center hover:opacity-70">
              料金
            </a>
            <a
              href="#reserve"
              className="hidden rounded-full border px-5 py-2 font-bold md:inline-flex"
              style={{ borderColor: clay, color: clay }}
            >
              体験予約
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="max-md:scroll-mt-12 [&>section[id]]:max-md:scroll-mt-12">
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pt-8 pb-20 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-10 md:pt-16 md:pb-28">
          <div>
            <p className="text-2xl italic md:text-3xl" style={{ ...serif, color: clay }}>
              Feel lighter, every week.
            </p>
            <h1 className="mt-5 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.45] font-medium tracking-[0.04em]">
              はじめての人に、
              <br />
              いちばんやさしい
              <br />
              スタジオを。
            </h1>
            <p className="mt-6 max-w-[26em] leading-[2.1] text-[15px] opacity-80 md:text-base">
              女性専用・少人数制のピラティス＆ストレッチスタジオ。運動が久しぶりの方でも、自分のペースで続けられます。
            </p>
            <div className="mt-9">
              <Reserve className="hidden md:inline-flex" />
              <p className="mt-3 text-sm opacity-75">体験レッスン 2,000円（税込）・所要60分</p>
              <DemoReserveNote className="mt-1" />
            </div>
          </div>
          <div>
            <img
              src="/images/demo/lumina-studio.webp"
              srcSet="/images/demo/lumina-studio-sm.webp 800w, /images/demo/lumina-studio.webp 1600w"
              sizes="(min-width: 768px) 50vw, 100vw"
              alt="自然光が入るピラティススタジオ（イメージ）"
              width={1600}
              height={1032}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-t-[999px] object-cover md:aspect-[4/5]"
            />
          </div>
        </section>

        <section id="first" className="bg-[#F1EBE2]">
          <div className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
            <p className="text-3xl italic md:text-4xl" style={{ ...serif, color: clay }}>
              For your first visit
            </p>
            <h2 className="mt-3 text-2xl font-medium tracking-[0.04em] md:text-3xl">
              はじめての方へ
            </h2>
            <dl className="mt-12 grid gap-6 md:grid-cols-3">
              {worries.map((w) => (
                <div key={w.q} className="rounded-[20px] bg-[#FAF7F2] p-7">
                  <dt className="text-lg leading-[1.7] font-bold">{w.q}</dt>
                  <dd className="mt-4 text-[15px] leading-[2] opacity-80">{w.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="classes" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
          <p className="text-3xl italic md:text-4xl" style={{ ...serif, color: clay }}>
            Classes
          </p>
          <h2 className="mt-3 text-2xl font-medium tracking-[0.04em] md:text-3xl">クラス紹介</h2>
          <ul className="mt-12 border-t border-[#E9DFD1]">
            {classes.map((c) => (
              <li
                key={c.en}
                className="grid gap-3 border-b border-[#E9DFD1] py-8 md:grid-cols-[1.2fr_1fr_1.4fr] md:items-baseline md:gap-8"
              >
                <p className="text-3xl" style={serif}>
                  {c.en}
                </p>
                <div>
                  <h3 className="font-bold">{c.jp}</h3>
                  <p className="mt-1 inline-block rounded-full bg-[#E9DFD1] px-3 py-0.5 text-xs">
                    {c.level}
                  </p>
                </div>
                <p className="text-[15px] leading-[2] opacity-80">{c.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-hidden>
          <img
            src="/images/demo/lumina-room.webp"
            alt=""
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[21/9] w-full object-cover"
          />
        </section>

        <section id="price" className="mx-auto max-w-[1200px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-3xl italic md:text-4xl" style={{ ...serif, color: clay }}>
                Price
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-[0.04em] md:text-3xl">料金</h2>
              <p className="mt-6 text-[15px] leading-[2] opacity-80">
                表示価格は税込です。サンプルのための架空の料金です。
              </p>
            </div>
            <dl className="divide-y divide-[#E9DFD1] border-y border-[#E9DFD1]">
              {[
                ["体験レッスン", "2,000円"],
                ["月4回コース", "13,200円／月"],
                ["月8回コース", "22,000円／月"],
                ["通い放題", "29,700円／月"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between py-5">
                  <dt>{k}</dt>
                  <dd className="text-2xl" style={serif}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="reserve" className="bg-[#E9DFD1]">
          <div className="mx-auto max-w-[1200px] px-5 py-24 text-center md:px-10 md:py-32">
            <p className="text-4xl italic md:text-5xl" style={{ ...serif, color: clay }}>
              Your first step
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-[0.04em] md:text-3xl">
              予約は3ステップで完了します
            </h2>
            <ol className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s} className="rounded-[20px] bg-[#FAF7F2] px-5 py-7">
                  <span className="text-4xl" style={{ ...serif, color: clay }}>
                    {i + 1}
                  </span>
                  <p className="mt-2 font-bold">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mx-auto mt-12 max-w-xl rounded-[20px] border border-[#8A6A52]/40 bg-[#FAF7F2] p-6 text-left">
              <p className="font-bold" style={{ color: clay }}>
                これは制作サンプルです
              </p>
              <p className="mt-2 text-[15px] leading-[1.9] opacity-85">
                実際のサイトでは、ここから予約サービスのクラス一覧へ移動します。LUMINA FITNESS
                は実在しないスタジオのため、予約は受け付けていません。
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-10 text-xs opacity-70 md:flex-row md:justify-between md:px-10">
        <p className="text-lg tracking-[0.2em]" style={serif}>
          LUMINA FITNESS
        </p>
        <p>架空店舗の制作サンプル／Design &amp; Build: CONVERT STUDIO／Photos: Unsplash</p>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 bg-[#FAF7F2]/95 p-3 shadow-[0_-8px_24px_-12px_rgb(59_51_45/.25)] md:hidden">
        <Reserve className="w-full" />
      </div>
    </div>
  );
}
