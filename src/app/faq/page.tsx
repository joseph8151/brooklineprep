import { pageMeta } from "@/lib/seo";
import { faqs } from "@/content/common";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";

export const metadata = pageMeta({
  title: "자주 묻는 질문",
  description:
    "선생님 선발, 시범 수업, 수업료, 화상 수업, 레벨테스트 준비, 방문 지역, 결제, 일정 변경 등 브룩라인 프렙에 자주 묻는 질문과 답변.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="자주 묻는 질문"
        description="더 궁금한 점은 전화 · 문자로 편하게 문의해 주세요."
        crumbs={[{ href: "/faq/", label: "FAQ" }]}
      />
      <section className="section">
        <div className="container-x max-w-4xl">
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <CtaBanner title="찾으시는 답이 없나요? 편하게 물어보세요." />
    </>
  );
}
