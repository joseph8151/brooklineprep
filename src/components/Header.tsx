"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { CallLink } from "./ContactLinks";
import { mainNav } from "@/content/nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const norm = (p: string) => p.replace(/\/+$/, "");
  const isActive = (href: string) => {
    const cur = norm(pathname ?? "");
    const target = norm(href);
    return cur === target || cur.startsWith(`${target}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        본문 바로가기
      </a>
      <div className="container-x flex h-[68px] items-center justify-between gap-4 md:h-20">
        <Logo />

        <nav aria-label="주 메뉴" className="hidden xl:block">
          <ul className="flex items-center gap-6 text-[15px] font-medium">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`py-2 transition-colors hover:text-crimson ${
                    isActive(item.href) ? "text-crimson" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CallLink className="btn-primary hidden !min-h-11 !px-5 md:inline-flex" />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[10px] text-navy xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-gold/25 bg-ivory xl:hidden"
      >
        <nav aria-label="모바일 메뉴" className="container-x py-4">
          <ul className="divide-y divide-gold/20">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-serif text-[17px] font-semibold ${
                    isActive(item.href) ? "text-crimson" : "text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <CallLink className="btn-primary mt-4 w-full" />
        </nav>
      </div>
    </header>
  );
}
