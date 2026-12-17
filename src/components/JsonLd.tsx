import { site } from "@/config/site";
import { phoneDigits } from "@/lib/contact";

/** EducationalOrganization 구조화 데이터 (리뷰 · 평점 스키마 없음) */
export default function JsonLd() {
  const areas = [...site.areas.now, ...site.areas.next, ...site.areas.later];
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.brand.ko,
    alternateName: site.brand.en,
    slogan: site.brand.slogan,
    url: site.domain,
    logo: `${site.domain}/favicon.svg`,
    image: `${site.domain}/og.png`,
    telephone: phoneDigits().startsWith("0") ? `+82-${phoneDigits().slice(1)}` : phoneDigits(),
    description:
      "국제학교 · 해외 커리큘럼 학생을 위한 프리미엄 1:1 튜터링. 킨더부터 미국 커리큘럼 수학 · 과학(K–12), AP · IB · IGCSE, 사고력 수학 레벨테스트 대비. 방문 · 화상 수업. 미국 위스콘신 대학교 물리학과 출신 원장 운영.",
    ...(site.director.name
      ? { founder: { "@type": "Person", name: site.director.name, alumniOf: { "@type": "CollegeOrUniversity", name: site.director.schoolEn } } }
      : {}),
    areaServed: [
      ...areas.map((name) => ({ "@type": "Place", name })),
      { "@type": "Country", name: "대한민국" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      availableLanguage: ["Korean", "English"],
    },
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
