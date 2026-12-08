import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { isFormReady, site } from "@/config/site";

export const metadata: Metadata = {
  title: "お問い合わせ・無料相談",
  description: "Webサイトの新規制作・リニューアル、LP制作のご相談はこちらから。ご相談は無料です。",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/" },
};

const notes = [
  "内容を確認のうえ、ご入力いただいたメールアドレスへご連絡します。",
  "要件がまとまっていなくても大丈夫です。分かる範囲でご記入ください。",
  "ご相談の段階で費用は発生しません。",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        name="Contact"
        title="お問い合わせ・無料相談"
        lead="Webサイトの新規制作やリニューアル、LP制作について、お気軽にご相談ください。"
      />
      <div className="container-x pb-24 md:pb-36">
        <div className="grid-12 gap-y-12">
          <aside className="order-2 col-span-12 md:order-0 md:col-span-3">
            <ul className="space-y-4 border-t border-rule pt-6 text-sm leading-[1.85] text-slate">
              {isFormReady() && notes.map((n) => <li key={n}>{n}</li>)}
              <li>
                メールでのご連絡は{" "}
                <a href={`mailto:${site.email}`} className="break-all font-bold underline">
                  {site.email}
                </a>
                へお送りください。
              </li>
            </ul>
          </aside>
          <div className="col-span-12 md:col-span-9 lg:col-span-8">
            {isFormReady() ? (
              <ContactForm />
            ) : (
              <p className="rounded-[var(--radius-panel)] border border-rule bg-white p-6">
                現在はメールでご相談を受け付けています。
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
