import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

/** details/summary 기반 아코디언 (JS 없이 동작, 키보드 접근 가능) */
export default function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-gold/30 border-y border-gold/30">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="flex gap-3 font-serif text-[17px] font-bold text-navy md:text-lg">
              <span aria-hidden="true" className="font-display text-xl text-gold-dark">Q.</span>
              {item.q}
            </h3>
            <Plus
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-gold-dark transition-transform group-open:rotate-45"
            />
          </summary>
          <div className="flex gap-3 pb-6 pl-0 md:pl-1">
            <span aria-hidden="true" className="font-display text-xl text-crimson">A.</span>
            <p className="text-ink">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
