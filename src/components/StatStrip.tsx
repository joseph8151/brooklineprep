export type Stat = { value: string; label: string };

/** 핵심 숫자 4칸 (서비스 특징만 표기) */
export default function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 md:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.value}
          className={`flex flex-col-reverse py-7 md:py-9 ${i % 2 === 1 ? "border-l border-navy/14 pl-5" : "pr-5"} ${
            i >= 2 ? "border-t border-navy/14 md:border-t-0" : ""
          } md:border-l md:pl-6 md:first:border-l-0 md:first:pl-0`}
        >
          <dt className="mt-1.5 text-[13px] text-muted">{s.label}</dt>
          <dd className="font-display text-[26px] leading-tight font-semibold text-navy md:text-[30px]">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
