import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Work } from "@/content/works";
import { SAMPLE_LABEL, works } from "@/content/works";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { FinalCta } from "@/components/sections/FinalCta";

/* eslint-disable @next/next/no-img-element -- static export, images are pre-optimized WebP */

export function WorkDetail({ work }: { work: Work }) {
  const other = works.find((w) => w.slug !== work.slug)!;
  return (
    <>
      <article>
        <div className="container-x pt-10 md:pt-16">
          <Link
            href="/works/"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-slate hover:text-ink"
          >
            <ArrowLeft aria-hidden className="size-4" />
            制作サンプル一覧
          </Link>
          <div className="grid-12 mt-8 gap-y-6">
            <div className="col-span-12 lg:col-span-8">
              <SampleBadge className="text-slate" />
              <h1 className="latin mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[1.02] font-bold tracking-[-0.035em]">
                {work.name}
              </h1>
              <p className="mt-3 text-slate">{work.category}</p>
            </div>
            <div className="col-span-12 self-end lg:col-span-4">
              <p className="text-[15px] leading-[2] text-ink/80 md:text-base">{work.lead}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={work.demoHref} variant="primary">
                  デモサイトを開く
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <div className="container-x mt-12 md:mt-16">
          <div className="grid-12 items-end gap-y-6">
            <div className="col-span-12 overflow-hidden rounded-[var(--radius-panel)] shadow-[var(--shadow-depth)] md:col-span-9">
              <img
                src={work.thumb}
                alt={`${work.name} のPC表示`}
                width={1440}
                height={900}
                className="block aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="col-span-6 col-start-4 overflow-hidden rounded-[18px] border-[5px] border-ink bg-ink shadow-[var(--shadow-depth)] sm:col-span-4 sm:col-start-5 md:col-span-3 md:col-start-auto">
              <img
                src={work.thumbMobile}
                alt={`${work.name} のスマートフォン表示`}
                width={390}
                height={780}
                loading="lazy"
                className="block aspect-[1/2] w-full rounded-[13px] object-cover object-top"
              />
            </div>
          </div>
          <p className="mt-4 text-xs text-slate">
            {SAMPLE_LABEL}。掲載している店舗・人物・料金は架空のものです。
          </p>
        </div>

        <div className="container-x py-24 md:py-32">
          <div className="grid-12 gap-y-12">
            <h2 className="latin col-span-12 text-[15px] font-medium md:col-span-3">
              Concept
              <span className="period" />
            </h2>
            <div className="col-span-12 md:col-span-9">
              <p className="max-w-[36em] text-lg leading-[2] font-medium md:text-xl">
                {work.concept}
              </p>
              <dl className="mt-14 grid gap-10 md:grid-cols-2">
                <div>
                  <dt className="text-sm text-slate">カラー</dt>
                  <dd className="mt-4 flex flex-wrap gap-4">
                    {work.palette.map((c) => (
                      <span key={c.hex} className="flex items-center gap-2 text-sm">
                        <span
                          aria-hidden
                          className="size-8 rounded-[var(--radius-panel)] border border-rule"
                          style={{ background: c.hex }}
                        />
                        <span>
                          {c.name}
                          <span className="latin block text-xs text-slate">{c.hex}</span>
                        </span>
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate">書体</dt>
                  <dd className="mt-4 text-[15px]">{work.type}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="grid-12 mt-24 gap-y-10">
            <h2 className="latin col-span-12 text-[15px] font-medium md:col-span-3">
              Decisions
              <span className="period" />
            </h2>
            <ul className="col-span-12 border-b border-rule md:col-span-9">
              {work.decisions.map((d) => (
                <li
                  key={d.title}
                  className="grid gap-3 border-t border-rule py-8 md:grid-cols-[1fr_1.4fr] md:gap-10"
                >
                  <h3 className="text-lg font-bold md:text-xl">{d.title}</h3>
                  <p className="text-[15px] leading-[1.95] text-slate">{d.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-24 flex flex-col justify-between gap-6 border-t border-rule pt-8 sm:flex-row sm:items-center">
            <a
              href={work.demoHref}
              className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-signal"
            >
              {work.name} のデモサイトを開く
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <Link
              href={`/works/${other.slug}/`}
              className="inline-flex min-h-11 items-center gap-2 text-slate hover:text-ink"
            >
              次のサンプル：<span className="latin font-bold text-ink">{other.name}</span>
            </Link>
          </div>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
