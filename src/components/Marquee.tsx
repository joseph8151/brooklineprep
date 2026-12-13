const items = [
  "Kindergarten Math",
  "Grade 1 Number Sense",
  "Pre-Algebra",
  "Algebra 1 · 2",
  "Geometry",
  "AP Calculus AB · BC",
  "AP Physics 1 · 2 · C",
  "AP Chemistry",
  "IB Math AA · AI",
  "IB Internal Assessment",
  "IGCSE Mathematics",
  "IGCSE Physics",
  "AMC 8 · 10 · 12",
  "SAT Math",
  "SSAT · ISEE",
  "Science Fair",
  "사고력 수학",
];

/** 과목 마퀴 (장식용 — 같은 내용이 프로그램 섹션에 텍스트로 있음) */
export default function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-display text-[22px] text-navy italic md:text-[26px]">{t}</span>
          <span className="text-gold">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-gold/30 bg-butter py-4">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
