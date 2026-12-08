import { Check } from "lucide-react";
import { plans, pricingNotes } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { isFormReady } from "@/config/site";

const yen = (n: number) => n.toLocaleString("ja-JP");

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-16 md:py-36">
      <div className="container-x">
        <SectionIndex
          id="pricing-title"
          name="Pricing"
          title="料金プラン"
          lead="制作範囲と金額を、最初に明確にします。どのプランが合うか分からない場合も、ご相談のうえでご提案します。"
        />
        <ul className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3 lg:items-stretch lg:gap-0">
          {plans.map((p) => {
            const dark = p.featured;
            return (
              <li
                key={p.name}
                className={`flex flex-col rounded-[var(--radius-panel)] p-7 md:p-9 ${
                  dark
                    ? "on-dark bg-night text-white shadow-[var(--shadow-depth)] lg:-my-6 lg:py-14"
                    : "border border-rule bg-white lg:first:rounded-r-none lg:first:border-r-0 lg:last:rounded-l-none lg:last:border-l-0"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="latin text-xl font-bold tracking-[0.02em]">{p.name}</h3>
                  {dark && (
                    <span className="rounded-[var(--radius-control)] bg-signal px-2.5 py-1 text-xs font-bold">
                      おすすめ
                    </span>
                  )}
                </div>
                <p className={`mt-3 text-sm ${dark ? "text-mist" : "text-slate"}`}>{p.summary}</p>
                <p className="mt-8 flex items-baseline gap-1">
                  <span className="latin text-[44px] leading-none font-medium tracking-[-0.03em] md:text-[52px]">
                    {yen(p.price)}
                  </span>
                  <span className="text-base font-bold">円</span>
                </p>
                <ul
                  className={`mt-8 flex-1 space-y-3 border-t pt-7 text-[15px] ${dark ? "border-rule-dark" : "border-rule"}`}
                >
                  {p.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-[1.7]">
                      <Check
                        aria-hidden
                        className={`mt-[0.3em] size-4 shrink-0 ${dark ? "text-signal-light" : "text-signal"}`}
                        strokeWidth={2.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`/contact/?plan=${p.id}`}
                  variant={dark ? "primary" : "secondary"}
                  className="mt-9 w-full"
                >
                  {isFormReady() ? `${p.name}で相談する` : "お問い合わせ先を見る"}
                </ButtonLink>
              </li>
            );
          })}
        </ul>
        <ul className="mt-12 max-w-[52em] space-y-2 text-[13px] leading-[1.85] text-slate">
          {pricingNotes.map((n) => (
            <li key={n} className="flex gap-2">
              <span aria-hidden>※</span>
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
