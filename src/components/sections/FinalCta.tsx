import { ButtonLink } from "@/components/ui/ButtonLink";
import { contactLabel, isFormReady } from "@/config/site";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="on-signal bg-signal text-white">
      <div className="container-x grid-12 gap-y-10 py-16 md:py-32">
        <h2
          id="cta-title"
          className="col-span-12 text-[clamp(2.25rem,6vw,5rem)] leading-[1.15] font-bold tracking-[-0.03em] lg:col-span-8"
        >
          あなたのビジネスに、
          <br />
          次の一歩を。
        </h2>
        <div className="col-span-12 self-end lg:col-span-4">
          <p className="max-w-[26em] text-[15px] leading-[2] text-white md:text-base">
            Webサイトの新規制作やリニューアルについて、まずはお気軽にご相談ください。
            内容が固まっていなくても大丈夫です。
          </p>
          <ButtonLink href="/contact/" variant="inverse" arrow className="mt-8 w-full sm:w-auto">
            {contactLabel}
          </ButtonLink>
          {isFormReady() && <p className="mt-4 text-[13px] text-white">ご相談は無料です。</p>}
        </div>
      </div>
    </section>
  );
}
