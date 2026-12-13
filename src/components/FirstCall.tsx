import { ClipboardList, Compass, Receipt, UserCheck } from "lucide-react";

const items = [
  { icon: ClipboardList, title: "지금 상황 정리", body: "학교 · 학년 · 커리큘럼 · 최근 성적과 과제를 함께 짚어 봅니다." },
  { icon: Compass, title: "목표와 우선순위", body: "학교 수업 따라가기, 시험 대비, 선행 중 무엇이 먼저인지 정리합니다." },
  { icon: UserCheck, title: "맞는 선생님 유형", body: "선생님 등급, 한국어 설명 필요 여부, 방문 · 화상 중 맞는 방식을 추천합니다." },
  { icon: Receipt, title: "예상 수업료와 일정", body: "권장 수업 시간과 횟수, 예상 수업료를 투명하게 안내드립니다." },
];

/** 첫 상담에서 정리해 드리는 것 */
export default function FirstCall() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((it) => (
        <li key={it.title} className="reveal flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm md:p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold-light">
            <it.icon aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="font-bold text-white">{it.title}</h3>
            <p className="mt-1 text-[15px] text-white/75">{it.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
