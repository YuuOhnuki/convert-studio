import { strengths } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { site } from "@/config/site";

export function Strengths() {
  return (
    <section aria-labelledby="strengths-title" className="bg-white py-16 md:py-36">
      <div className="container-x">
        <SectionIndex
          id="strengths-title"
          name="Approach"
          title="担当者と制作の進め方"
          lead={`CONVERT STUDIOは${site.operator}が運営しています。ご依頼前に、制作するページ・予約先へのつなぎ方・公開後の費用をご確認いただけます。`}
        />
        <dl className="mt-14 border-b border-rule md:mt-20">
          {strengths.map((s) => (
            <div key={s.key} className="grid-12 gap-y-2 border-t border-rule py-7 md:py-9">
              <p aria-hidden className="latin col-span-12 text-[15px] text-signal md:col-span-3">
                {s.key}
              </p>
              <dt className="col-span-12 text-lg font-bold md:col-span-4 md:text-xl">{s.title}</dt>
              <dd className="col-span-12 text-[15px] leading-[1.95] text-slate md:col-span-5">
                {s.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
