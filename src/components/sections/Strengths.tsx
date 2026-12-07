import { strengths } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";

export function Strengths() {
  return (
    <section aria-labelledby="strengths-title" className="bg-white py-24 md:py-36">
      <div className="container-x">
        <SectionIndex
          id="strengths-title"
          name="Approach"
          title="CONVERT STUDIOが約束すること"
          lead="成果を数字で約束することはできません。そのかわり、制作の進め方と品質について、はっきりお約束できることがあります。"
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
