import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { programs } from "@/content/programs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about/",
    "/programs/",
    ...programs.map((p) => `/programs/${p.slug}/`),
    "/pricing/",
    "/areas/",
    "/process/",
    "/resources/",
    "/faq/",
    "/contact/",
  ];
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${site.domain}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/programs/") ? 0.9 : 0.7,
  }));
}
