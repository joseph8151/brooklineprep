export type Step = { title: string; body: string };

/** 단계 안내 — 굵은 상단 괘선 + 단계 번호 */
export default function Timeline({ steps }: { steps: Step[]; horizontal?: boolean }) {
  const cols = steps.length === 5 ? "lg:grid-cols-5" : steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-4";
  return (
    <ol className={`grid gap-x-8 ${cols}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="reveal border-t-2 border-navy pt-4 pb-8">
          <span className="label">Step {i + 1}</span>
          <h3 className="mt-2 text-[17px] font-bold text-navy">
            <span className="sr-only">{i + 1}단계. </span>
            {s.title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
