import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

const paths = ["/", "/works/", "/works/axis/", "/works/lumina/", "/contact/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.6,
  }));
}
