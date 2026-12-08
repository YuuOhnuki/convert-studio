import type { Metadata } from "next";
import { getWork } from "@/content/works";
import { WorkDetail } from "@/components/portfolio/WorkDetail";
import { workImageUrl } from "@/components/portfolio/WorkImage";

const work = getWork("lumina");

export const metadata: Metadata = {
  title: "LUMINA FITNESS（制作サンプル）",
  description: `${work.category}を想定した架空店舗の制作サンプル。${work.lead}`,
  alternates: { canonical: "/works/lumina/" },
  openGraph: {
    url: "/works/lumina/",
    images: [{ url: workImageUrl(work.slug), width: 1440, height: 900 }],
  },
};

export default function Page() {
  return <WorkDetail work={work} />;
}
