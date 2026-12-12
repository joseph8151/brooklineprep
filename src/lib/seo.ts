import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMetaInput = {
  /** 브랜드명이 뒤에 자동으로 붙습니다 (absolute: true면 그대로 사용) */
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
};

export function pageMeta({ title, description, path, absolute = false }: PageMetaInput): Metadata {
  const fullTitle = absolute ? title : `${title} | ${site.brand.ko}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: `${site.brand.ko} ${site.brand.en}`,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.brand.en} — ${site.brand.slogan}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
