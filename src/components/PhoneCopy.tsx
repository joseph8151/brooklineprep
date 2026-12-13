"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/config/site";
import { telHref } from "@/lib/contact";

/** 큰 전화번호 — PC에서는 클릭 시 복사, 모바일에서는 전화 연결 */
export default function PhoneCopy({ dark = false }: { dark?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.phone);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = site.phone;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const numberCls = `font-display text-4xl font-semibold tracking-wide md:text-6xl ${dark ? "text-white" : "text-navy"}`;

  return (
    <div className="flex flex-col items-start gap-2">
      {/* 모바일: 탭하면 전화 */}
      <a href={telHref()} className={`${numberCls} md:hidden`} aria-label={`전화 걸기 ${site.phone}`}>
        {site.phone}
      </a>
      {/* PC: 클릭하면 복사 */}
      <button
        type="button"
        onClick={copy}
        className={`group hidden items-center gap-4 text-left md:inline-flex`}
        aria-label={`전화번호 ${site.phone} 복사하기`}
      >
        <span className={numberCls}>{site.phone}</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-sm font-medium transition-colors ${
            dark
              ? "border-gold/60 text-gold-light group-hover:bg-white/5"
              : "border-gold text-navy group-hover:bg-cream"
          }`}
        >
          {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
          {copied ? "복사되었습니다" : "클릭하여 복사"}
        </span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "전화번호가 복사되었습니다" : ""}
      </span>
    </div>
  );
}
