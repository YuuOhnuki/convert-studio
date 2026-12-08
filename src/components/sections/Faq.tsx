import { faqs } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-16 md:py-36">
      <div className="container-x">
        <SectionIndex id="faq-title" name="FAQ" title="よくあるご質問" />
        <div className="grid-12 mt-12 md:mt-16">
          <div className="col-span-12 border-b border-rule md:col-span-9 md:col-start-4">
            {faqs.map((f) => (
              <details key={f.q} className="faq group border-t border-rule">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-bold md:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="relative size-4 shrink-0">
                    <span className="absolute top-1/2 left-0 h-[2px] w-4 -translate-y-1/2 bg-ink" />
                    <span className="absolute top-0 left-1/2 h-4 w-[2px] -translate-x-1/2 bg-ink transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <div className="faq-body">
                  <p className="max-w-[40em] pb-7 text-[15px] leading-[2] text-ink/75">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
