import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/content/programs";

const letter: Record<Program["slug"], string> = {
  "us-curriculum": "A",
  "us-advanced": "A+",
  "ap-ib-igcse": "B",
  "level-test": "C",
};

/** 네이비 배경용 트랙 카드 — 큰 트랙 문자 + 골드 엣지 */
export default function ProgramCardDark({ program }: { program: Program }) {
  return (
    <Link href={`/programs/${program.slug}/`} className="card-dark group flex h-full flex-col overflow-hidden p-7">
      <span
        aria-hidden="true"
        className="text-gold-grad pointer-events-none absolute -top-3 right-4 font-display text-[110px] leading-none font-semibold opacity-90"
      >
        {letter[program.slug]}
      </span>
      <p className="text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">{program.track}</p>
      <h3 className="mt-16 font-display text-[26px] leading-tight font-semibold text-white">{program.name}</h3>
      <p className="mt-2 text-sm font-medium text-white/80">{program.nameKo}</p>
      <p className="mt-4 flex-1 text-[15px] text-white/70">{program.summary}</p>
      <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light">
        자세히 보기
        <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
