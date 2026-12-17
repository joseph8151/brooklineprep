const points = [
  { grade: "Kindergarten", text: "킨더인데 벌써 수학 시간에 영어 용어를 못 알아들어서, 아이가 수학을 어렵게 느끼기 시작했어요." },
  { grade: "Grade 1–5", text: "숙제를 봐주고 싶은데 영어로 된 문장제라, 어디서부터 설명해야 할지 막막해요." },
  { grade: "Grade 6–9", text: "계산은 잘하는데 ‘Explain your reasoning’만 나오면 손을 못 대고, 점수가 기대만큼 안 나와요." },
  { grade: "AP", text: "시험까지 몇 달 남지 않았는데, FRQ를 어떻게 써야 점수가 나오는지 감이 오지 않아요." },
  { grade: "IB", text: "IA 마감은 다가오는데 주제도 못 정했고, 학교 선생님께 묻기엔 시간이 부족해요." },
  { grade: "Level Test", text: "사고력 수학 레벨테스트 날짜는 정해졌는데, 어떤 유형을 어떻게 준비할지 모르겠어요." },
];

/** 훅 — 학부모님이 마주치는 순간들 (실제 후기가 아닌 상황 예시) */
export default function PainPoints() {
  return (
    <ul className="grid md:grid-cols-2 md:gap-x-14">
      {points.map((p) => (
        <li key={p.grade} className="reveal rule-t grid gap-2 py-6 sm:grid-cols-[110px_1fr] sm:gap-4">
          <span className="text-[12px] sm:pt-1 font-semibold tracking-[0.08em] text-crimson uppercase">{p.grade}</span>
          <p className="font-serif text-[17px] leading-[1.65] font-bold text-navy md:text-[18px]">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}
