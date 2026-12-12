export type Stat = { value: string; label: string };

/** 핵심 숫자 4칸 (사실 기반 서비스 특징만 표기) */
export default function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px border-y border-gold/30 bg-gold/30 md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.value} className="flex flex-col-reverse items-center bg-ivory px-3 py-8 text-center md:py-10">
          <dt className="mt-2 text-[13px] text-muted md:text-sm">{s.label}</dt>
          <dd className="font-display text-[26px] leading-tight font-semibold text-navy md:text-[34px]">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
