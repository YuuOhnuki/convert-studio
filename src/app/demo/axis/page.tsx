import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import { DemoNotice, DemoReserveNote } from "@/components/portfolio/DemoNotice";

/* eslint-disable @next/next/no-img-element -- static export, images are pre-optimized WebP */

const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });

export const metadata: Metadata = {
  title: "AXIS PERSONAL GYM（架空店舗の制作サンプル）",
  description: "CONVERT STUDIOによる架空のパーソナルジムの制作サンプル。実在の店舗ではありません。",
  robots: { index: false, follow: true },
};

const gold = "#C8A15A";

const pillars = [
  {
    en: "Private",
    jp: "完全個室",
    body: "他の利用者の目を気にせず、トレーニングだけに集中できる個室のみの設計。",
  },
  {
    en: "Program",
    jp: "専属プログラム",
    body: "初回の姿勢・動作チェックから、目的に合わせた16週間の計画を組み立てます。",
  },
  {
    en: "Record",
    jp: "数値で振り返る",
    body: "重量、回数、体組成をセッションごとに記録し、変化を一緒に確認します。",
  },
];

const courses = [
  { name: "体験トレーニング", detail: "カウンセリング＋60分セッション", price: "5,500" },
  { name: "BASIC 16", detail: "60分 × 16回／4か月", price: "198,000" },
  { name: "INTENSIVE 32", detail: "60分 × 32回／4か月", price: "352,000" },
  { name: "MONTHLY", detail: "60分 × 4回／月額", price: "52,800" },
];

const flow = [
  { t: "体験予約", b: "空き枠から日時を選び、オンラインで予約します。" },
  { t: "カウンセリング", b: "目標と生活習慣をうかがい、動作をチェックします。" },
  { t: "体験セッション", b: "実際のメニューを体験し、プランをご提案します。" },
];

function ReserveButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#reserve"
      className={`inline-flex min-h-12 items-center justify-center px-7 text-[15px] font-bold tracking-[0.08em] text-black transition-colors hover:bg-[#d9b778] ${className}`}
      style={{ background: gold }}
    >
      体験トレーニングを予約する
    </a>
  );
}

export default function AxisDemo() {
  const display = { fontFamily: "var(--font-oswald), sans-serif" } as const;
  return (
    <div className={`${oswald.variable} min-h-screen bg-[#0A0A0A] pb-20 text-[#EDE8DF] md:pb-0`}>
      <DemoNotice />
      <header className="on-dark sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/95">
        <div className="mx-auto flex min-h-16 max-w-[1280px] flex-wrap items-center justify-between gap-x-4 px-5 md:px-10">
          <a
            href="#top"
            className="flex items-center gap-3 text-2xl font-bold tracking-[0.18em]"
            style={display}
          >
            <span aria-hidden className="h-6 w-[3px]" style={{ background: gold }} />
            AXIS
          </a>
          <nav
            aria-label="サンプルサイトのナビゲーション"
            className="flex w-full flex-wrap items-center gap-x-4 text-sm md:w-auto md:gap-x-8"
          >
            <a href="#concept" className="inline-flex min-h-10 items-center hover:text-white">
              コンセプト
            </a>
            <a href="#price" className="inline-flex min-h-10 items-center hover:text-white">
              料金
            </a>
            <a href="#flow" className="inline-flex min-h-10 items-center hover:text-white">
              体験の流れ
            </a>
            <a
              href="#reserve"
              className="hidden border px-4 py-2 font-bold hover:bg-white/5 md:inline-flex"
              style={{ borderColor: gold, color: gold }}
            >
              体験予約
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="max-md:scroll-mt-12 [&>section[id]]:max-md:scroll-mt-12">
        <section className="relative isolate flex min-h-[calc(100svh-6.5rem)] items-end overflow-hidden">
          <img
            src="/images/demo/axis-hero.webp"
            srcSet="/images/demo/axis-hero-sm.webp 800w, /images/demo/axis-hero.webp 1600w"
            sizes="100vw"
            alt=""
            width={1600}
            height={1067}
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover opacity-55"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-transparent"
          />
          <div className="mx-auto w-full max-w-[1280px] px-5 pt-24 pb-14 md:px-10 md:pb-20">
            <p className="text-sm tracking-[0.3em]" style={{ ...display, color: gold }}>
              PRIVATE PERSONAL TRAINING
            </p>
            <h1
              className="mt-4 text-[clamp(4rem,15vw,12rem)] leading-[0.86] font-bold uppercase"
              style={display}
            >
              Build
              <br />
              your axis<span style={{ color: gold }}>.</span>
            </h1>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-[28em] text-base leading-[2] md:text-lg">
                体の軸から、変えていく。
                <br />
                完全個室で、あなたのためだけの16週間を。
              </p>
              <div>
                <ReserveButton />
                <DemoReserveNote className="mt-3" />
              </div>
            </div>
          </div>
        </section>

        <section id="concept" className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-12 md:grid-cols-[5fr_7fr]">
            <h2 className="text-4xl leading-[1.05] font-bold uppercase md:text-6xl" style={display}>
              Train
              <br />
              with
              <br />
              intent<span style={{ color: gold }}>.</span>
            </h2>
            <div>
              <p className="text-xl leading-[1.9] font-bold md:text-2xl">
                「なんとなく通う」を、終わらせる。
              </p>
              <p className="mt-6 max-w-[34em] leading-[2] text-[#EDE8DF]/75">
                AXISは、目的を持って体を変えたい人のためのパーソナルジムです。種目の選び方から食事の考え方まで、すべてに理由があるトレーニングを提供します。
              </p>
              <ul className="mt-12 border-t border-white/15">
                {pillars.map((p) => (
                  <li
                    key={p.en}
                    className="grid gap-2 border-b border-white/15 py-7 md:grid-cols-[10rem_1fr]"
                  >
                    <p className="text-2xl uppercase" style={{ ...display, color: gold }}>
                      {p.en}
                    </p>
                    <div>
                      <h3 className="text-lg font-bold">{p.jp}</h3>
                      <p className="mt-1 text-[15px] leading-[1.9] text-[#EDE8DF]/70">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-hidden className="grid grid-cols-2 gap-1 md:grid-cols-[2fr_1fr]">
          <img
            src="/images/demo/axis-floor.webp"
            alt=""
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[4/3] size-full object-cover md:aspect-[16/9]"
          />
          <img
            src="/images/demo/axis-plate.webp"
            alt=""
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[4/3] size-full object-cover md:aspect-auto"
          />
        </section>

        <section id="price" className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
          <h2 className="text-5xl font-bold uppercase md:text-7xl" style={display}>
            Price<span style={{ color: gold }}>.</span>
          </h2>
          <p className="mt-4 text-[15px] text-[#EDE8DF]/70">
            入会金なし。表示価格はすべて税込です（サンプルのための架空の料金です）。
          </p>
          <dl className="mt-12 border-t border-white/15">
            {courses.map((c) => (
              <div
                key={c.name}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-white/15 py-6"
              >
                <dt className="text-lg font-bold md:text-xl">{c.name}</dt>
                <dd className="row-span-2 text-right text-3xl md:text-5xl" style={display}>
                  <span className="text-base align-top" style={{ color: gold }}>
                    ¥
                  </span>
                  {c.price}
                </dd>
                <dd className="text-sm text-[#EDE8DF]/60">{c.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="flow" className="bg-[#141414]">
          <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-32">
            <h2 className="text-5xl font-bold uppercase md:text-7xl" style={display}>
              First session<span style={{ color: gold }}>.</span>
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {flow.map((f, i) => (
                <li key={f.t} className="border-t-2 pt-6" style={{ borderColor: gold }}>
                  <p className="text-5xl" style={{ ...display, color: gold }}>
                    {i + 1}
                  </p>
                  <h3 className="mt-4 text-xl font-bold">{f.t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.9] text-[#EDE8DF]/70">{f.b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="reserve" className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-36">
          <h2
            className="text-[clamp(3rem,9vw,7rem)] leading-[0.95] font-bold uppercase"
            style={display}
          >
            Start
            <br />
            today<span style={{ color: gold }}>.</span>
          </h2>
          <p className="mt-8 max-w-[30em] text-lg leading-[2]">
            体験トレーニングは、カウンセリング込みで60分。ウェアとシューズは無料でお貸しします。
          </p>
          <div className="mt-10 border p-6 md:max-w-xl" style={{ borderColor: gold }}>
            <p className="font-bold" style={{ color: gold }}>
              これは制作サンプルです
            </p>
            <p className="mt-2 text-[15px] leading-[1.9] text-[#EDE8DF]/80">
              実際のサイトでは、ここからLINE公式アカウントや予約サービスの空き枠ページへ移動します。AXIS
              PERSONAL GYM は実在しない店舗のため、予約は受け付けていません。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-10 text-xs text-[#EDE8DF]/55 md:flex-row md:justify-between md:px-10">
          <p className="tracking-[0.2em]" style={display}>
            AXIS PERSONAL GYM
          </p>
          <p>架空店舗の制作サンプル／Design &amp; Build: CONVERT STUDIO／Photos: Unsplash</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0A0A0A]/95 p-3 md:hidden">
        <ReserveButton className="w-full" />
      </div>
    </div>
  );
}
