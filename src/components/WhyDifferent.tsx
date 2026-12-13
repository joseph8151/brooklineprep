const items = [
  {
    en: "Math in English",
    title: "영어로 생각하는 수학",
    body: "국제학교 수학은 문제를 읽고 이해하는 것부터가 언어입니다. sum, product, difference, at least 같은 표현을 모르면 아는 개념도 틀립니다. 그래서 개념과 함께 '수학 영어'를 같이 가르칩니다.",
  },
  {
    en: "Show Your Work",
    title: "답보다 '과정'을 보는 평가",
    body: "미국식 · IB 평가는 정답만큼 풀이 과정과 설명을 봅니다. 왜 그렇게 풀었는지 문장으로 쓰는 연습이 되어 있지 않으면, 실력보다 낮은 점수를 받기 쉽습니다.",
  },
  {
    en: "Every School Differs",
    title: "학교마다 다른 커리큘럼과 진도",
    body: "같은 Grade 7이라도 학교마다 교재 · 진도 · 과정(US · IB MYP · IGCSE)이 다릅니다. 정해진 반 진도보다, 우리 아이 학교 일정에 맞춘 1:1 수업이 효과적인 이유입니다.",
  },
  {
    en: "Rubric-based",
    title: "루브릭으로 채점되는 과제",
    body: "랩 리포트 · 프로젝트 · IA처럼 기준표(rubric)로 평가되는 과제가 많습니다. 기준을 정확히 읽고 그에 맞춰 쓰는 방법을 알면, 같은 노력으로 더 좋은 결과를 낼 수 있습니다.",
  },
];

/** 설명 섹션 — 국제학교 수학 · 과학은 왜 다른가 */
export default function WhyDifferent() {
  return (
    <ol className="grid gap-x-12 gap-y-2 md:grid-cols-2">
      {items.map((it, i) => (
        <li key={it.title} className="reveal border-t border-gold/40 py-8">
          <div className="flex items-baseline gap-4">
            <span aria-hidden="true" className="text-gold-grad font-display text-5xl leading-none font-semibold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-xs font-semibold tracking-[0.2em] text-crimson uppercase">{it.en}</p>
          </div>
          <h3 className="mt-4 text-xl font-bold text-navy md:text-[22px]">{it.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink md:text-base">{it.body}</p>
        </li>
      ))}
    </ol>
  );
}
