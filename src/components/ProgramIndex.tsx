import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Program } from "@/content/programs";

/** 프로그램 목록 — 안내 책자의 목차처럼 한 줄씩 */
export default function ProgramIndex({ programs }: { programs: Program[] }) {
  return (
    <ul className="border-t-2 border-navy">
      {programs.map((p) => (
        <li key={p.slug} className="rule-b">
          <Link
            href={`/programs/${p.slug}/`}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 transition-colors hover:bg-parchment md:grid-cols-[150px_1.2fr_1fr_auto] md:px-4 md:py-7"
          >
            <span className="label md:text-[13px]">{p.track}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-5 text-navy transition-transform group-hover:translate-x-1 md:order-last"
            />
            <span className="col-span-2 md:col-span-1">
              <span className="block font-display text-[24px] leading-tight font-semibold text-navy md:text-[26px]">{p.name}</span>
              <span className="mt-1 block text-[14px] text-ink">{p.nameKo}</span>
            </span>
            <span className="col-span-2 text-[15px] text-muted md:col-span-1">{p.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
