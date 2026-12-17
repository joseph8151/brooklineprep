/** 학년별 학습 과정표 — 학교 안내 책자의 '교육 과정' 페이지처럼 */
const rows = [
  { grade: "K – G2", ko: "킨더 · 저학년", topics: "Number sense, 영어 수학 용어, 관찰 중심 Science" },
  { grade: "G3 – G5", ko: "초등 고학년", topics: "Fractions, Word problems, Life · Earth Science" },
  { grade: "G6 – G8", ko: "중등", topics: "Pre-Algebra, Algebra 1, AMC 8, 실험 리포트" },
  { grade: "G9 – G12", ko: "고등", topics: "Algebra 2, Precalculus, Calculus, Physics, SAT Math" },
  { grade: "AP · IB · IGCSE", ko: "시험 과정", topics: "FRQ · Paper 대비, IA 지도, EE 방향 코칭" },
];

export default function CourseLadder({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? "text-white" : "text-ink"}>
      <div className={`flex items-baseline justify-between pb-3 ${dark ? "border-b border-gold/50" : "border-b-2 border-navy"}`}>
        <p className={`font-display text-xl italic ${dark ? "text-gold-light" : "text-navy"}`}>Course of Study</p>
        <p className={`text-xs ${dark ? "text-white/60" : "text-muted"}`}>Kindergarten → AP</p>
      </div>
      <dl>
        {rows.map((r) => (
          <div
            key={r.grade}
            className={`grid grid-cols-[118px_1fr] gap-3 py-3.5 sm:grid-cols-[130px_1fr] ${dark ? "border-b border-white/12" : "rule-b"}`}
          >
            <dt>
              <span className={`block font-display text-[17px] font-semibold whitespace-nowrap ${dark ? "text-white" : "text-navy"}`}>{r.grade}</span>
              <span className={`block text-xs ${dark ? "text-white/55" : "text-muted"}`}>{r.ko}</span>
            </dt>
            <dd className={`text-[14px] leading-relaxed ${dark ? "text-white/80" : "text-ink"}`}>{r.topics}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
