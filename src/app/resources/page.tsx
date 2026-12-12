import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import BlogCards from "@/components/BlogCards";
import CtaBanner from "@/components/CtaBanner";

export const metadata = pageMeta({
  title: "학습 정보 · 블로그",
  description:
    "AP · IB · IGCSE, 미국 수학 · 물리 · 과학, 사고력 수학 레벨테스트, 지역 수업 안내, 학부모 공부법까지. 브룩라인 프렙 네이버 블로그 모음.",
  path: "/resources/",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="학습 정보"
        description="과목별 학습 전략과 시험 정보, 학부모님을 위한 정보를 네이버 블로그에서 나누고 있습니다."
        crumbs={[{ href: "/resources/", label: "학습 정보" }]}
      />
      <section className="section">
        <div className="container-x">
          <BlogCards headingLevel="h2" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
