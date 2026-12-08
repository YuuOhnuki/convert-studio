import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { works } from "@/content/works";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { WorkImage } from "@/components/portfolio/WorkImage";

export function WorksShowcase({ headingLevel = "h2" }: { headingLevel?: "h2" | "h1" }) {
  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className={headingLevel === "h2" ? "py-16 md:py-36" : "pb-24 md:pb-36"}
    >
      <div className="container-x">
        {headingLevel === "h2" && (
          <SectionIndex
            id="works-title"
            name="Works"
            title="制作サンプル"
            lead="架空の店舗を想定し、業種とお客様像から設計した自主制作のサンプルです。実際に動くデモサイトもご覧いただけます。"
          />
        )}
        {headingLevel === "h1" && (
          <h2 id="works-title" className="sr-only">
            制作サンプル一覧
          </h2>
        )}
        <div className="mt-14 space-y-24 md:mt-20 md:space-y-32">
          {works.map((w, i) => (
            <article
              key={w.slug}
              className="grid-12 group gap-y-8"
              aria-labelledby={`work-${w.slug}`}
            >
              <Link
                href={`/works/${w.slug}/`}
                tabIndex={-1}
                aria-hidden
                className={`col-span-12 block overflow-hidden rounded-[var(--radius-panel)] lg:col-span-8 ${i % 2 ? "lg:order-2 lg:col-start-5" : ""}`}
              >
                <WorkImage
                  image={w.slug}
                  alt=""
                  sizes="(min-width: 1360px) 850px, (min-width: 1024px) 65vw, calc(100vw - 40px)"
                  className="aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.025]"
                  priority={headingLevel === "h1" && i === 0}
                />
              </Link>
              <div
                className={`col-span-12 flex flex-col lg:col-span-4 ${i % 2 ? "lg:order-1" : ""} lg:pt-2`}
              >
                <SampleBadge className="self-start text-slate" />
                <h3
                  id={`work-${w.slug}`}
                  className="latin mt-5 text-[28px] leading-tight font-bold md:text-[34px]"
                >
                  {w.name}
                </h3>
                <p className="mt-1 text-sm text-slate">{w.category}</p>
                <p className="mt-5 text-[15px] leading-[1.95] text-ink/80">{w.lead}</p>
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-bold">
                  <Link
                    href={`/works/${w.slug}/`}
                    className="group/l inline-flex min-h-11 items-center gap-2 border-b-2 border-ink hover:border-signal hover:text-signal"
                  >
                    設計のポイントを見る
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover/l:translate-x-1"
                    />
                  </Link>
                  <a
                    href={w.demoHref}
                    className="inline-flex min-h-11 items-center gap-2 text-slate hover:text-ink"
                  >
                    デモサイトを開く
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
