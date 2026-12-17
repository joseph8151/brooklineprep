import { whyBrookline } from "@/content/common";

/** 관리 시스템 4가지 — 텍스트 중심 */
export default function WhyGrid() {
  return (
    <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
      {whyBrookline.map((w, i) => (
        <li key={w.title} className="reveal border-t-2 border-navy pt-5 pb-8">
          <span className="font-display text-[18px] font-semibold text-gold-dark">{i + 1}.</span>
          <h3 className="mt-2 text-[17px] font-bold text-navy">{w.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">{w.body}</p>
        </li>
      ))}
    </ol>
  );
}
