import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "CONVERT STUDIOにおける個人情報の取り扱いについて。",
  alternates: { canonical: "/privacy/" },
  openGraph: { url: "/privacy/" },
};

const sections = [
  {
    h: "取得する情報",
    p: [
      "お問い合わせフォームを通じて、お名前、企業名・店舗名、メールアドレス、WebサイトのURL、ご相談内容など、お客様ご自身が入力した情報を取得します。",
    ],
  },
  {
    h: "利用目的",
    p: [
      "取得した情報は、次の目的の範囲内で利用します。",
      "・お問い合わせへの回答、お見積もりの作成およびご連絡",
      "・ご依頼いただいた制作業務の遂行",
      "・サービス改善のための統計的な分析（個人を特定しない形に限ります）",
    ],
  },
  {
    h: "第三者提供",
    p: ["法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供することはありません。"],
  },
  {
    h: "外部サービスの利用",
    p: [
      "お問い合わせフォームの入力内容は、外部のフォーム送信サービス Formspree を経由して当方へ送信されます。",
      "当サイトはアクセス解析ツールを導入する場合があります。導入した場合は、このページで使用するツールと取得する情報を明示します。",
    ],
  },
  {
    h: "安全管理",
    p: ["取得した個人情報は、漏えい、滅失、き損を防ぐため、適切な安全管理措置を講じて管理します。"],
  },
  {
    h: "開示・訂正・削除",
    p: [
      "ご本人から個人情報の開示、訂正、利用停止、削除のご請求があった場合は、本人確認のうえ、法令に従い遅滞なく対応します。お問い合わせフォームよりご連絡ください。",
    ],
  },
  {
    h: "改定",
    p: [
      "本ポリシーの内容は、必要に応じて変更することがあります。変更後の内容は本ページに掲載した時点から適用されます。",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader name="Privacy" title="プライバシーポリシー" />
      <div className="container-x pb-24 md:pb-36">
        <div className="grid-12">
          <div className="col-span-12 md:col-span-9 md:col-start-4 lg:col-span-7 lg:col-start-4">
            <p className="leading-[2] text-ink/80">
              {site.name}
              （以下「当方」）は、お客様の個人情報を適切に取り扱うため、以下のとおりプライバシーポリシーを定めます。
            </p>
            <ol className="mt-12 space-y-12">
              {sections.map((s, i) => (
                <li key={s.h}>
                  <h2 className="text-xl font-bold">
                    {i + 1}. {s.h}
                  </h2>
                  {s.p.map((t) => (
                    <p key={t} className="mt-3 text-[15px] leading-[2] text-ink/80">
                      {t}
                    </p>
                  ))}
                </li>
              ))}
              <li>
                <h2 className="text-xl font-bold">
                  {sections.length + 1}. 運営者・お問い合わせ窓口
                </h2>
                <dl className="mt-4 grid grid-cols-[7em_1fr] gap-y-2 text-[15px] leading-[1.9]">
                  <dt className="text-slate">名称</dt>
                  <dd>{site.name}</dd>
                  <dt className="text-slate">運営者</dt>
                  <dd>{site.operator}</dd>
                  <dt className="text-slate">連絡先</dt>
                  <dd className="break-all">
                    <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </dl>
              </li>
            </ol>
            <p className="mt-16 text-sm text-slate">
              制定日：<time dateTime={site.privacyEffectiveDate}>{site.privacyEffectiveDate}</time>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
