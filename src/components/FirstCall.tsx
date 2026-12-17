const items = [
  { title: "지금 상황", body: "학교 · 학년 · 커리큘럼 · 최근 성적과 과제를 함께 짚어 봅니다." },
  { title: "목표와 우선순위", body: "학교 수업 따라가기, 시험 대비, 선행 중 무엇이 먼저인지 정리합니다." },
  { title: "맞는 선생님", body: "선생님 등급, 한국어 설명 필요 여부, 방문 · 화상 중 맞는 방식을 추천합니다." },
  { title: "수업료와 일정", body: "권장 수업 시간과 횟수, 예상 수업료를 안내드립니다." },
];

/** 첫 상담에서 정리해 드리는 것 */
export default function FirstCall() {
  return (
    <dl className="grid sm:grid-cols-2 sm:gap-x-10">
      {items.map((it) => (
        <div key={it.title} className="reveal rule-t-dark py-5">
          <dt className="font-bold text-gold-light">{it.title}</dt>
          <dd className="mt-1.5 text-[15px] leading-relaxed text-white/75">{it.body}</dd>
        </div>
      ))}
    </dl>
  );
}
