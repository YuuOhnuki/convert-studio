import { steps } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="on-dark bg-night py-24 text-white md:py-36"
    >
      <div className="container-x">
        <SectionIndex
          id="process-title"
          name="Process"
          title="ご相談から公開まで"
          lead="各段階で何をするか、何が決まるかを共有しながら進めます。ご相談の段階で費用は発生しません。"
        />
        <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t border-rule-dark pt-6 pb-12">
              <span aria-hidden className="absolute top-[-1px] left-0 h-px w-12 bg-signal-light" />
              <p className="latin text-sm text-signal-light">
                <span className="sr-only">ステップ</span>STEP {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 max-w-[26em] text-[15px] leading-[1.95] text-mist">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
