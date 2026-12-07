import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { WorksShowcase } from "@/components/sections/WorksShowcase";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "制作サンプル",
  description:
    "CONVERT STUDIOの制作サンプル。架空の店舗を想定した自主制作のコンセプトデザインと、実際に閲覧できるデモサイトを掲載しています。",
  alternates: { canonical: "/works/" },
  openGraph: { url: "/works/" },
};

export default function WorksPage() {
  return (
    <>
      <PageHeader
        name="Works"
        title="制作サンプル"
        lead="ここに掲載しているのは、架空の店舗を想定して制作した自主制作のサンプルです。実際のお客様からのご依頼による制作物ではありません。業種とお客様像からどのように設計するかを、実際に動くデモサイトとあわせてご覧ください。"
      />
      <WorksShowcase headingLevel="h1" />
      <FinalCta />
    </>
  );
}
