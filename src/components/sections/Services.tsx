import { services } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="on-dark bg-night py-24 text-white md:py-36"
    >
      <div className="container-x">
        <SectionIndex
          id="services-title"
          name="Services"
          title={
            <>
              つくるのは、
              <br className="md:hidden" />
              予約までの道すじです。
            </>
          }
          lead="見た目を整えるだけでは、お客様は動きません。誰に、何を、どの順番で伝え、どこで申し込んでもらうか。デザインと導線をひとつの設計として考えます。"
        />
        <div className="grid-12 mt-14 md:mt-20">
          <dl className="col-span-12 grid gap-x-10 md:col-span-9 md:col-start-4 md:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="border-t border-rule-dark py-8">
                <dt className="text-lg font-bold md:text-xl">{s.title}</dt>
                <dd className="mt-3 text-[15px] leading-[1.95] text-mist">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
