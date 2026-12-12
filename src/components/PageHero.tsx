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

/** 하위 페이지 공통 히어로 (네이비 패널) */
export default function PageHero({ eyebrow, title, description, crumbs = [], children }: Props) {
  return (
    <section className="navy-panel watermark-b">
      <div className="container-x py-16 md:py-24">
        {crumbs.length > 0 && (
          <nav aria-label="현재 위치" className="mb-8 text-xs text-white/70">
            <ol className="flex flex-wrap items-center gap-1">
              <li>
                <Link href="/" className="hover:text-gold-light">홈</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1">
                  <ChevronRight aria-hidden="true" className="size-3" />
                  <Link href={c.href} className="hover:text-gold-light">{c.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow-dark">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[30px] font-bold text-white md:text-[44px]">{title}</h1>
        <span className="gold-rule mt-6" aria-hidden="true" />
        {description && <p className="mt-6 max-w-2xl text-white/85 md:text-[17px]">{description}</p>}
        {children}
      </div>
    </section>
  );
}
