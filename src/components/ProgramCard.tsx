import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { accentBar, type Program } from "@/content/programs";

export default function ProgramCard({ program, headingLevel = "h3" }: { program: Program; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link
      href={`/programs/${program.slug}/`}
      className="card group relative flex h-full flex-col overflow-hidden p-6 pt-7 transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_10px_30px_-12px_rgba(11,26,51,0.25)] md:p-7 md:pt-8"
    >
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] ${accentBar[program.accent]}`} />
      <p className="font-display text-lg font-semibold tracking-wide text-gold-dark">{program.track}</p>
      <H className="mt-1 font-display text-[22px] font-semibold text-navy">{program.name}</H>
      <p className="mt-1 text-sm font-medium text-ink">{program.nameKo}</p>
      <p className="mt-4 flex-1 text-[15px] text-muted">{program.summary}</p>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
        자세히 보기
        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
