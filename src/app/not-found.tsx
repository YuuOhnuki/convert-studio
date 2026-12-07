import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = { title: "ページが見つかりません", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteShell>
      <section className="container-x grid-12 gap-y-6 py-28 md:py-40">
        <p
          aria-hidden
          className="latin col-span-12 text-[clamp(5rem,16vw,12rem)] leading-none font-bold tracking-[-0.05em] md:col-span-6"
        >
          404
          <span className="period" />
        </p>
        <div className="col-span-12 self-end md:col-span-6">
          <h1 className="text-2xl font-bold md:text-3xl">お探しのページは見つかりませんでした</h1>
          <p className="mt-4 leading-[2] text-ink/75">
            URLが変更されたか、ページが削除された可能性があります。トップページから目的の情報をお探しください。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/">トップページへ</ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              お問い合わせ
            </ButtonLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
