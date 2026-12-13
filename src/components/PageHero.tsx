import Link from "next/link";
import { ChevronRight } from "lucide-react";
import HeroShapes from "./HeroShapes";

type Crumb = { href: string; label: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

/** 하위 페이지 공통 히어로 — 밝은 크림 톤 */
export default function PageHero({ eyebrow, title, description, crumbs = [], children }: Props) {
  return (
    <section className="light-panel border-b border-gold/20">
      <HeroShapes className="pointer-events-none absolute top-1/2 right-[-40px] hidden h-[340px] -translate-y-1/2 opacity-90 md:block lg:right-[4%]" />
      <div className="container-x relative py-14 md:py-20">
        {crumbs.length > 0 && (
          <nav aria-label="현재 위치" className="mb-7 text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link href="/" className="hover:text-crimson">홈</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1">
                  <ChevronRight aria-hidden="true" className="size-3" />
                  <Link href={c.href} className="hover:text-crimson">{c.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-2xl text-[30px] font-bold text-navy md:text-[42px]">{title}</h1>
        <span className="gold-rule mt-6" aria-hidden="true" />
        {description && <p className="mt-6 max-w-xl text-ink md:text-[17px]">{description}</p>}
        {children}
      </div>
    </section>
  );
}
