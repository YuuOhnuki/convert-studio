import { ButtonLink } from "@/components/ui/ButtonLink";

/* eslint-disable @next/next/no-img-element -- static export, images are pre-optimized WebP */

const facts = [
  { label: "初稿まで", value: "最短72時間", note: true },
  { label: "制作費", value: "49,800円から" },
  { label: "対応端末", value: "スマートフォン対応" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Swiss column guides: the grid the whole page is set on. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="container-x grid-12 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-full border-l border-rule/70 last:border-r" />
          ))}
        </div>
      </div>

      <div className="container-x relative pt-14 pb-20 md:pt-24 md:pb-28">
        <h1
          id="hero-title"
          className="text-[clamp(2.6rem,7.6vw,7rem)] leading-[1.12] font-bold tracking-[-0.035em]"
        >
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-line block" style={{ animationDelay: "60ms" }}>
              見られる
              <br className="sm:hidden" />
              サイトから、
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-line block" style={{ animationDelay: "180ms" }}>
              選ばれる
              <br className="sm:hidden" />
              サイトへ
              <span className="period hero-period" aria-hidden />
              <span className="sr-only">。</span>
            </span>
          </span>
        </h1>

        <div className="grid-12 mt-10 gap-y-14 md:mt-16">
          <div className="hero-fade col-span-12 md:col-span-5 lg:col-span-4">
            <p className="max-w-[30em] text-[15px] leading-[2] text-ink/80 md:text-base">
              デザインと集客導線を一体で設計するWeb制作スタジオ。
              あなたのビジネスの魅力を、次の問い合わせや予約につなげます。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact/" arrow>
                無料で相談する
              </ButtonLink>
              <ButtonLink href="/#works" variant="secondary">
                制作サンプルを見る
              </ButtonLink>
            </div>
            <dl className="mt-10 grid grid-cols-3 border-t border-rule pt-5">
              {facts.map((f, i) => (
                <div key={f.label} className={i > 0 ? "border-l border-rule pl-4" : "pr-4"}>
                  <dt className="text-[11px] text-slate">{f.label}</dt>
                  <dd className="mt-1 text-[13px] leading-snug font-bold md:text-sm">
                    {f.value}
                    {f.note && <sup className="ml-0.5 text-[10px] text-slate">*</sup>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[11px] text-slate">
              * 素材・要件確定後、初稿提出までの目安です。
            </p>
          </div>

          <figure className="col-span-12 md:col-span-7 md:col-start-6">
            <div className="relative md:-mr-[12vw] lg:-mr-[8vw]">
              <div className="hero-settle overflow-hidden rounded-[var(--radius-panel)] bg-night shadow-[var(--shadow-depth)]">
                <img
                  src="/images/works/axis.webp"
                  alt="制作サンプル AXIS PERSONAL GYM のトップページ"
                  width={1440}
                  height={900}
                  fetchPriority="high"
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div className="hero-wipe absolute -bottom-10 left-4 w-[34%] max-w-[220px] overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-[var(--shadow-depth)] md:-bottom-12 md:-left-8">
                <img
                  src="/images/works/lumina-mobile.webp"
                  alt="制作サンプル LUMINA FITNESS のスマートフォン表示"
                  width={390}
                  height={780}
                  className="block aspect-[1/2] w-full rounded-[13px] object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-16 text-xs text-slate md:mt-20 md:pl-[calc(34%+1rem)] ">
              制作サンプル：AXIS PERSONAL GYM／LUMINA FITNESS（いずれも架空店舗）
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
