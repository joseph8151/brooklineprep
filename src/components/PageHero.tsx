import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { href: string; label: string };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

/** 하위 페이지 공통 히어로 — 단정한 아이보리 + 하단 괘선 */
export default function PageHero({ eyebrow, title, description, crumbs = [], children }: Props) {
  return (
    <section className="light-panel rule-b">
      <div className="container-x py-14 md:py-20">
        {crumbs.length > 0 && (
          <nav aria-label="현재 위치" className="mb-10 text-xs text-muted">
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
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 text-[32px] leading-[1.25] font-bold tracking-[-0.015em] text-navy md:text-[46px]">{title}</h1>
            <span className="gold-rule mt-6" aria-hidden="true" />
          </div>
          {description && <p className="text-[15px] leading-[1.8] text-ink md:text-[17px] lg:pb-1">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
