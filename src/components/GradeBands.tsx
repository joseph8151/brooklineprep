import Link from "next/link";

const bands = [
  {
    grade: "K – G2",
    title: "킨더 · 저학년",
    body: "수 감각과 영어 수학 표현을 손으로 만지고 말하며 익힙니다. 처음 만나는 미국식 수학을 즐겁게 시작하도록 돕습니다.",
    href: "/programs/us-curriculum/",
    link: "Track A",
    note: "킨더 · Grade 1 수업 가능",
  },
  {
    grade: "G3 – G5",
    title: "초등 고학년",
    body: "분수 · 소수 · 문장제와 Science 기초를 다집니다. 사고력 수학 레벨테스트 준비도 함께할 수 있습니다.",
    href: "/programs/level-test/",
    link: "Track C",
  },
  {
    grade: "G6 – G8",
    title: "중등",
    body: "Pre-Algebra · Algebra 1 · 통합과학으로 고등 과정의 기초를 만들고 AMC · SSAT 같은 다음 목표를 준비합니다.",
    href: "/programs/us-advanced/",
    link: "Track A+",
  },
  {
    grade: "G9 – G12",
    title: "고등 · AP · IB · IGCSE",
    body: "Calculus · Physics · Chemistry부터 AP · IB · IGCSE 시험과 IA까지, 목표 점수에 맞춰 계획합니다.",
    href: "/programs/ap-ib-igcse/",
    link: "Track B",
  },
];

/** 학년별 4단계 — 텍스트 중심 4단 구성 */
export default function GradeBands() {
  return (
    <ol className="grid border-t-2 border-navy sm:grid-cols-2 lg:grid-cols-4">
      {bands.map((b) => (
        <li
          key={b.grade}
          className="reveal flex flex-col border-b border-navy/14 py-7 sm:odd:pr-6 sm:even:border-l sm:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:py-8 lg:odd:pr-6 lg:first:border-l-0 lg:first:pl-0"
        >
          <span className="font-display text-[30px] leading-none font-semibold text-navy">{b.grade}</span>
          <h3 className="mt-4 text-[17px] font-bold text-navy">{b.title}</h3>
          {b.note && <p className="mt-2 text-[13px] font-semibold text-crimson">{b.note}</p>}
          <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink">{b.body}</p>
          <Link href={b.href} className="text-link mt-5 self-start text-sm">
            {b.link} 보기
          </Link>
        </li>
      ))}
    </ol>
  );
}
