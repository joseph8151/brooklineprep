import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import DirectorProfile from "@/components/DirectorProfile";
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
  { en: "Expertise", ko: "전문성", body: "과목과 커리큘럼을 깊이 이해하는 선생님만 수업합니다." },
  { en: "Care", ko: "세심함", body: "학생의 성향과 학교 생활까지 살피며 수업을 설계합니다." },
  { en: "Transparency", ko: "투명함", body: "수업료 기준과 학습 진행 상황을 숨김없이 공유합니다." },
  { en: "Results", ko: "결과", body: "목표에서 거꾸로 계획하고, 매달 진행 상황을 점검합니다." },
];

const vetting = [
  { step: "서류", detail: "학력 · 성적 · 경력", body: "전공과 학업 배경, 해당 과정 지도 경험을 확인합니다." },
  { step: "인터뷰", detail: "교육 철학 · 소통", body: "학생 · 학부모님과의 소통 방식과 교육 철학을 확인합니다." },
  { step: "시범수업", detail: "설명력 · 정확성", body: "실제 수업처럼 설명하게 하여 개념의 정확성과 전달력을 평가합니다." },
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
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle eyebrow="Our Story" title="왜 브룩라인 프렙인가요" />
          <div className="prose-ko text-[16px] leading-[1.9] md:text-[17px]">
            <p>
              국제학교와 해외 커리큘럼 학생은 늘고 있지만, 영어로 진행되는 미국식 수학 · 과학이나 AP · IB · IGCSE를
              제대로 가르칠 수 있는 선생님은 여전히 찾기 어렵습니다.
            </p>
            <p>
              브룩라인 프렙은 <strong className="font-semibold text-navy">검증 · 매칭 · 관리</strong>가 갖춰진 프리미엄
              튜터링으로 이 고민을 해결합니다. 킨더의 첫 수학부터 AP까지, 아이의 과정과 목표에 맞는 선생님을 연결하고
              매달 진행 상황을 확인합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section navy-panel">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <DirectorProfile dark />
          <div className="text-[16px] leading-[1.9] text-white/80 md:text-[17px] lg:pt-12">
            <h2 className="font-serif text-[26px] leading-snug font-bold text-white md:text-[32px]">
              {site.director.schoolKo} {site.director.majorKo}를 졸업한 원장이 직접 운영하는 튜터링입니다.
            </h2>
            <p className="mt-6">
              미국 대학에서 물리학을 공부하며 익힌 것은 공식보다 &lsquo;개념을 설명하는 힘&rsquo;이었습니다. 브룩라인 프렙은 그 경험을 기준으로 선생님을 검증하고, 아이에게 맞는 수업 방식을 함께 고민합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Core Values" title="네 가지 약속" />
          <dl className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.en} className="reveal border-t-2 border-navy pt-5 pb-8">
                <dt>
                  <span className="font-display text-[20px] font-semibold text-crimson italic">{v.en}</span>
                  <span className="mt-1 block text-[17px] font-bold text-navy">{v.ko}</span>
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Tutor Vetting"
            title="강사 검증 3단계"
            description="세 단계를 모두 통과한 선생님만 브룩라인 프렙에서 수업합니다."
          />
          <ol className="border-t-2 border-navy">
            {vetting.map((v, i) => (
              <li key={v.step} className="reveal rule-b grid gap-2 py-6 sm:grid-cols-[150px_1fr] sm:gap-6">
                <div>
                  <span className="label">Step {i + 1}</span>
                  <h3 className="mt-1 text-[19px] font-bold text-navy">{v.step}</h3>
                </div>
                <div>
                  <p className="text-sm font-semibold text-crimson">{v.detail}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink">{v.body}</p>
                </div>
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
            description="모든 등급은 같은 3단계 검증을 통과합니다. 등급은 지도 경력과 전문 영역에 따라 나뉘며, 수업료에 반영됩니다."
          />
          <dl className="mt-12 grid gap-x-10 md:grid-cols-3">
            {grades.map((g) => (
              <div key={g.name} className="reveal border-t-2 border-navy pt-5 pb-8">
                <dt className="font-display text-[26px] font-semibold text-navy">{g.name}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-ink">{g.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Dedicated Manager"
            title="한 명의 매니저가 끝까지"
            description="일정 · 문의 · 피드백을 한 명의 매니저가 끝까지 책임집니다. 선생님 매칭부터 일정 변경, 월간 리포트, 선생님 교체까지 한 창구에서 해결하실 수 있습니다."
          />
          <ul className="border-t-2 border-navy">
            {["수업 일정 조율 · 변경", "학습 상황 피드백 · 월간 리포트 전달", "선생님 교체 · 추가 과목 상담"].map((t) => (
              <li key={t} className="rule-b flex gap-4 py-4 text-ink">
                <span aria-hidden="true" className="mt-[0.75em] h-px w-4 shrink-0 bg-gold" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="How We Manage" title="브룩라인 프렙의 관리 방식" />
          <div className="mt-12">
            <WhyGrid />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
