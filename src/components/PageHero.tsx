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
      {/* 에디토리얼 외곽선 글자 + 아치 프레임 */}
      <p
        aria-hidden="true"
        className="outline-word pointer-events-none absolute right-[-0.04em] bottom-[-0.12em] hidden text-[150px] whitespace-nowrap opacity-70 md:block lg:text-[200px]"
      >
        {eyebrow.split(/[·—]/)[0].trim()}
      </p>
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 right-[6%] hidden -translate-y-1/2 lg:block">
        <div className="arch absolute -inset-3 border border-gold/30" />
        <div className="arch relative flex h-[320px] w-[270px] items-end justify-center overflow-hidden border border-gold/60 bg-gradient-to-b from-white to-cream">
          <HeroShapes className="h-[300px] w-[318px] translate-x-[-12px]" />
        </div>
      </div>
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
