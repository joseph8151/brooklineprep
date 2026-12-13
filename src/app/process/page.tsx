import { pageMeta } from "@/lib/seo";
import { processSteps } from "@/content/common";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Timeline from "@/components/Timeline";
import CtaBanner from "@/components/CtaBanner";

export const metadata = pageMeta({
  title: "수업 진행 과정 · 상담 → 매칭 → 수업 → 월간 리포트",
  description:
    "전화 · 문자 상담 후 24시간 안에 맞는 선생님을 제안드립니다. 첫 수업, 2회차 만족도 확인(무료 교체), 매달 학습 리포트까지 브룩라인 프렙의 수업 진행 과정.",
  path: "/process/",
});

const report = [
  { label: "이번 달 진도", value: "Algebra 1 — Linear Equations · Inequalities 단원 완료" },
  { label: "강점", value: "식 세우기와 계산의 정확도가 안정적입니다." },
  { label: "보완점", value: "문장제에서 조건을 식으로 옮기는 과정 연습이 더 필요합니다." },
  { label: "다음 달 목표", value: "Systems of Equations 단원 + 문장제 풀이 과정 영어로 쓰기" },
  { label: "선생님 코멘트", value: "질문이 늘어나고 풀이 과정을 설명하는 데 자신감이 생기고 있습니다." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="수업 진행 과정"
        description="상담부터 매칭, 수업, 월간 리포트까지. 처음부터 끝까지 전담 매니저가 함께합니다."
        crumbs={[{ href: "/process/", label: "진행 과정" }]}
      />

      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="Five Steps" title="다섯 단계로 진행됩니다" />
          <div className="mt-12">
            <Timeline steps={processSteps} />
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionTitle
            eyebrow="Monthly Report"
            title="월간 학습 리포트 예시"
            description="매달 진도 · 강점 · 보완점 · 다음 목표를 정리해 문자로 보내드립니다. 오른쪽은 형식을 보여드리기 위한 샘플이며, 실제 학생 정보가 아닙니다."
          />
          <article
            className="card relative overflow-hidden bg-white p-6 md:p-8"
            aria-label="월간 학습 리포트 샘플"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-navy" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold-dark">MONTHLY REPORT</p>
                <h3 className="mt-1 text-lg font-bold text-navy">○월 학습 리포트</h3>
                <p className="mt-1 text-sm text-muted">학생: 샘플 · Grade 8 · Track A</p>
              </div>
              <span className="rounded-full border border-crimson px-3 py-1 text-xs font-bold tracking-widest text-crimson">
                SAMPLE
              </span>
            </div>
            <dl className="mt-6 divide-y divide-gold/25 border-t border-gold/25">
              {report.map((r) => (
                <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-crimson">{r.label}</dt>
                  <dd className="text-[15px] text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted">※ 예시용 샘플이며 실제 학생 정보가 포함되어 있지 않습니다.</p>
          </article>
        </div>
      </section>

      <CtaBanner title="첫 단계는 한 통의 전화 또는 문자입니다." />
    </>
  );
}
