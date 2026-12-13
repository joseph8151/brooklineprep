import Link from "next/link";
import { ArrowRight, Atom, Blocks, GraduationCap, Shapes, Sparkles } from "lucide-react";

const bands = [
  {
    grade: "K–G2",
    en: "Early Years",
    title: "킨더 · 저학년",
    body: "수 감각과 영어 수학 용어를 손으로 만지고 말하며 익힙니다. 처음 만나는 미국식 수학을 즐겁게 시작해요.",
    href: "/programs/us-curriculum/",
    link: "Track A 보기",
    icon: Blocks,
    bg: "bg-butter",
    iconCls: "bg-gold text-navy",
    tag: "킨더 · Grade 1 수업 가능",
  },
  {
    grade: "G3–G5",
    en: "Elementary",
    title: "초등 고학년",
    body: "분수 · 소수 · 문장제와 Science 기초를 탄탄하게. 사고력 수학 레벨테스트 준비도 함께할 수 있습니다.",
    href: "/programs/level-test/",
    link: "Track C 보기",
    icon: Shapes,
    bg: "bg-blush",
    iconCls: "bg-crimson text-white",
  },
  {
    grade: "G6–G8",
    en: "Middle School",
    title: "중등",
    body: "Pre-Algebra · Algebra 1 · 통합과학으로 고등 과정의 기초를 만들고, AMC · SSAT 같은 다음 목표를 준비합니다.",
    href: "/programs/us-advanced/",
    link: "Track A+ 보기",
    icon: Atom,
    bg: "bg-sky",
    iconCls: "bg-navy text-white",
  },
  {
    grade: "G9–G12",
    en: "High School · AP",
    title: "고등 · AP · IB · IGCSE",
    body: "Calculus · Physics · Chemistry부터 AP · IB · IGCSE 시험과 IA까지, 목표 점수에 맞춰 계획합니다.",
    href: "/programs/ap-ib-igcse/",
    link: "Track B 보기",
    icon: GraduationCap,
    bg: "bg-cream",
    iconCls: "bg-white text-navy border border-gold/50",
  },
];

/** 학년별 4단계 — 킨더부터 AP까지 */
export default function GradeBands() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {bands.map((b, i) => (
        <li key={b.grade} className={`reveal relative flex flex-col rounded-2xl p-6 md:p-7 ${b.bg}`}>
          <div className="flex items-start justify-between">
            <span className={`flex size-12 items-center justify-center rounded-2xl ${b.iconCls}`}>
              <b.icon aria-hidden="true" className="size-6" />
            </span>
            <span className="font-display text-[28px] leading-none font-semibold text-navy">{b.grade}</span>
          </div>
          <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-crimson uppercase">
            <span className="sr-only">{i + 1}단계 </span>
            {b.en}
          </p>
          <h3 className="mt-1 text-lg font-bold text-navy">{b.title}</h3>
          {b.tag && (
            <p className="tag mt-3 self-start bg-white text-navy">
              <Sparkles aria-hidden="true" className="size-3.5 text-gold-dark" />
              {b.tag}
            </p>
          )}
          <p className="mt-3 flex-1 text-[15px] text-ink">{b.body}</p>
          <Link href={b.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-crimson">
            {b.link} <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
