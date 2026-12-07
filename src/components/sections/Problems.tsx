import { problems } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";

export function Problems() {
  return (
    <section aria-labelledby="problems-title" className="bg-white py-24 md:py-36">
      <div className="container-x">
        <SectionIndex
          id="problems-title"
          name="Issues"
          title={
            <>
              Webサイトのこと、
              <br className="md:hidden" />
              後回しになっていませんか。
            </>
          }
          lead="小さな店舗や個人のビジネスほど、本業が忙しく、サイトの見直しは先送りになりがちです。よくお聞きするのは、こんなお悩みです。"
        />
        <div className="grid-12 mt-14 md:mt-20">
          <ul className="col-span-12 grid gap-x-10 md:col-span-9 md:col-start-4 md:grid-cols-2">
            {problems.map((p) => (
              <li key={p.title} className="border-t border-rule py-7">
                <h3 className="text-lg font-bold md:text-xl">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.9] text-slate">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="col-span-12 mt-10 text-lg font-bold md:col-span-9 md:col-start-4 md:text-xl">
            ひとつでも当てはまるなら、それはサイトを見直す良いタイミングです。
          </p>
        </div>
      </div>
    </section>
  );
}
