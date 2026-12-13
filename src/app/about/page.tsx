import { Award, ClipboardCheck, Eye, HeartHandshake, MessagesSquare, Presentation, Target, UserRound } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import WhyGrid from "@/components/WhyGrid";
import CtaBanner from "@/components/CtaBanner";

export const metadata = pageMeta({
  title: "브랜드 소개 · 강사 검증 · 관리 시스템",
  description:
    "브룩라인 프렙은 국제학교 · 해외 커리큘럼 학생을 위한 프리미엄 1:1 튜터링입니다. 3단계 강사 검증, 커리큘럼 맞춤 매칭, 전담 매니저와 월간 리포트로 관리합니다.",
  path: "/about/",
});

const values = [
  { en: "Expertise", ko: "전문성", body: "과목과 커리큘럼을 깊이 이해하는 선생님만 수업합니다.", icon: Award },
  { en: "Care", ko: "세심함", body: "학생의 성향과 학교 생활까지 살피며 수업을 설계합니다.", icon: HeartHandshake },
  { en: "Transparency", ko: "투명함", body: "수업료 기준과 학습 진행 상황을 숨김없이 공유합니다.", icon: Eye },
  { en: "Results", ko: "결과", body: "목표에서 거꾸로 계획하고, 매달 진행 상황을 점검합니다.", icon: Target },
];

const vetting = [
  { step: "서류", detail: "학력 · 성적 · 경력", body: "전공과 학업 배경, 해당 과정 지도 경험을 확인합니다.", icon: ClipboardCheck },
  { step: "인터뷰", detail: "교육 철학 · 소통", body: "학생 · 학부모님과의 소통 방식과 교육 철학을 확인합니다.", icon: MessagesSquare },
  { step: "시범수업", detail: "설명력 · 정확성", body: "실제 수업처럼 설명하게 하여 개념의 정확성과 전달력을 평가합니다.", icon: Presentation },
];

const grades = [
  {
    name: "Standard",
    body: "3단계 검증을 통과하고 해당 과목 · 과정 지도 경험을 갖춘 선생님입니다. 학교 진도 관리와 개념 학습에 강합니다.",
  },
  {
    name: "Senior",
    body: "해당 커리큘럼 지도 경력이 충분하고, 시험 대비 · 내신 관리 경험이 풍부한 선생님입니다.",
  },
  {
    name: "Master",
    body: "오랜 지도 경력을 바탕으로 고난도 과목 · 최상위 목표 학생의 장기 커리큘럼을 설계할 수 있는 선생님입니다.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Brookline Prep"
        title="검증 · 매칭 · 관리가 갖춰진 프리미엄 튜터링"
        crumbs={[{ href: "/about/", label: "브랜드 소개" }]}
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionTitle eyebrow="Our Story" title="왜 브룩라인 프렙인가요" />
          <div className="prose-ko text-[16px] md:text-[17px]">
            <p>
              국제학교와 해외 커리큘럼 학생은 늘고 있지만, 영어로 진행되는 미국식 수학 · 과학이나 AP · IB · IGCSE를
              제대로 가르칠 수 있는 선생님은 여전히 찾기 어렵습니다.
            </p>
            <p>
              브룩라인 프렙은 <strong className="font-semibold text-navy">검증 · 매칭 · 관리</strong>가 갖춰진 프리미엄
              튜터링으로 이 고민을 해결합니다. Grade 1부터 AP까지, 아이의 과정과 목표에 맞는 선생님을 연결하고 끝까지
              함께합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Core Values" title="네 가지 약속" align="center" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.en} className="card reveal p-6 md:p-7">
                <v.icon aria-hidden="true" className="size-7 text-gold-dark" />
                <p className="mt-5 font-display text-xl font-semibold text-crimson">{v.en}</p>
                <h3 className="mt-1 text-lg font-bold text-navy">{v.ko}</h3>
                <p className="mt-2 text-[15px] text-muted">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionTitle
            eyebrow="Tutor Vetting"
            title="강사 검증 3단계"
            description="세 단계를 모두 통과한 선생님만 브룩라인 프렙에서 수업합니다."
          />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {vetting.map((v, i) => (
              <li key={v.step} className="card reveal relative overflow-hidden p-6 pt-7 md:p-7 md:pt-8">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-navy" />
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="font-display text-4xl font-semibold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <v.icon aria-hidden="true" className="size-7 text-navy" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-navy">
                  <span className="sr-only">{i + 1}단계 </span>
                  {v.step}
                </h3>
                <p className="mt-1 text-sm font-semibold text-crimson">{v.detail}</p>
                <p className="mt-3 text-[15px] text-muted">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle
            eyebrow="Tutor Levels"
            title="선생님 등급"
            description="모든 등급은 동일한 3단계 검증을 통과합니다. 등급은 지도 경력과 전문 영역에 따라 나뉘며, 수업료에 반영됩니다."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {grades.map((g, i) => (
              <li key={g.name} className="card reveal p-6 md:p-7">
                <p aria-hidden="true" className="text-gold-dark">
                  {"◆".repeat(i + 1)}
                  <span className="text-gold/40">{"◇".repeat(2 - i)}</span>
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-navy">{g.name}</h3>
                <p className="mt-3 text-[15px] text-muted">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Dedicated Manager" title="전담 매니저가 끝까지 책임집니다" />
            <p className="mt-6 text-[16px] md:text-[17px]">
              일정 · 문의 · 피드백을 한 명의 매니저가 끝까지 책임집니다. 선생님 매칭부터 수업 일정 변경, 월간 리포트
              전달, 선생님 교체까지 한 창구에서 해결하실 수 있습니다.
            </p>
          </div>
          <div className="card flex items-center gap-5 bg-cream p-7">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full border border-gold bg-white">
              <UserRound aria-hidden="true" className="size-8 text-navy" />
            </span>
            <ul className="space-y-1.5 text-[15px] text-ink">
              <li>· 수업 일정 조율 · 변경</li>
              <li>· 학습 상황 피드백 · 월간 리포트</li>
              <li>· 선생님 교체 · 추가 과목 상담</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Why Brookline" title="브룩라인 프렙의 관리 시스템" align="center" />
          <div className="mt-12">
            <WhyGrid />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
