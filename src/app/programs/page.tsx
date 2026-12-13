import { pageMeta } from "@/lib/seo";
import { programs } from "@/content/programs";
import { formatRange } from "@/config/site";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import ProgramCard from "@/components/ProgramCard";
import CtaBanner from "@/components/CtaBanner";

export const metadata = pageMeta({
  title: "프로그램 안내 · 국제학교 수학 · 과학 · AP · IB · IGCSE · 레벨테스트",
  description:
    "US 커리큘럼 K–12 수학 · 과학, 미국 교과 확장(Algebra · Physics · AMC · SAT Math), AP · IB · IGCSE, 사고력 수학 레벨테스트 대비까지 4가지 트랙의 1:1 수업.",
  path: "/programs/",
});

const guide = [
  { q: "킨더 · Grade 1, 영어로 배우는 첫 수학을 시작한다면", a: "Track A · US 커리큘럼" },
  { q: "국제학교 · 미국식 학교 수업을 따라가고 싶다면", a: "Track A · US 커리큘럼" },
  { q: "다음 코스 선행, AMC · SAT Math를 준비한다면", a: "Track A+ · 미국 교과 확장" },
  { q: "AP · IB · IGCSE 시험과 IA를 준비한다면", a: "Track B · AP · IB · IGCSE" },
  { q: "사고력 수학 학원 레벨테스트를 앞두고 있다면", a: "Track C · 레벨테스트 대비" },
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="킨더부터 AP까지, 4가지 트랙"
        description="아이의 학교 · 과정 · 목표에 맞는 트랙을 고르고, 상담을 통해 꼭 맞는 선생님을 연결해 드립니다."
        crumbs={[{ href: "/programs/", label: "프로그램" }]}
      />

      <section className="section">
        <div className="container-x">
          <ul className="grid gap-5 sm:grid-cols-2">
            {programs.map((p) => (
              <li key={p.slug} className="reveal">
                <ProgramCard program={p} headingLevel="h2" />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink">
            시간당 수업료: US 커리큘럼 · 확장 · 레벨테스트 {formatRange("us")} / AP · IB · IGCSE {formatRange("apibigcse")}
          </p>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Which Track?" title="어떤 트랙이 맞을까요?" />
          <dl className="mt-10 divide-y divide-gold/30 border-y border-gold/30">
            {guide.map((g) => (
              <div key={g.q} className="flex flex-col gap-1 py-5 md:flex-row md:items-center md:justify-between">
                <dt className="text-ink">{g.q}</dt>
                <dd className="font-serif font-bold text-navy">{g.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-ink">잘 모르겠다면 전화 · 문자로 학년과 학교만 알려주세요. 맞는 과정을 안내해 드립니다.</p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
