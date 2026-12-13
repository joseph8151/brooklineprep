import { BookOpenText, Clock3, FlaskConical, Languages, PenLine, Sprout } from "lucide-react";

const points = [
  {
    grade: "K–G2",
    icon: Sprout,
    text: "킨더인데 벌써 수학 시간에 영어 용어를 못 알아들어서, 아이가 ‘수학은 어려운 것’이라고 생각하기 시작했어요.",
  },
  {
    grade: "G1–G5",
    icon: Languages,
    text: "숙제를 봐주고 싶은데 영어로 된 문장제라, 어디서부터 어떻게 설명해야 할지 막막해요.",
  },
  {
    grade: "G6–G9",
    icon: PenLine,
    text: "계산은 잘하는데 ‘Explain your reasoning’만 나오면 손을 못 대고, 점수가 생각보다 안 나와요.",
  },
  {
    grade: "AP",
    icon: Clock3,
    text: "AP 시험까지 몇 달 남지 않았는데, FRQ를 어떻게 써야 점수가 나오는지 감이 오지 않아요.",
  },
  {
    grade: "IB",
    icon: FlaskConical,
    text: "IA 마감은 다가오는데 주제도 못 정했고, 학교 선생님께 묻기엔 시간이 부족해요.",
  },
  {
    grade: "Level Test",
    icon: BookOpenText,
    text: "사고력 수학 레벨테스트 날짜는 정해졌는데, 어떤 유형을 어떻게 준비해야 할지 모르겠어요.",
  },
];

/** 훅 섹션 — 학부모님이 겪는 순간들 (실제 후기가 아닌 상황 예시) */
export default function PainPoints() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {points.map((p) => (
        <li key={p.text} className="card reveal group relative flex flex-col p-6 md:p-7">
          <div className="flex items-center justify-between">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-navy text-gold-light">
              <p.icon aria-hidden="true" className="size-5" />
            </span>
            <span className="tag border border-gold/40 text-gold-dark">{p.grade}</span>
          </div>
          <p className="mt-5 text-[16px] leading-relaxed text-ink md:text-[17px]">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
