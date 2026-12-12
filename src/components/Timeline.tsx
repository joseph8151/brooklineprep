export type Step = { title: string; body: string };

/** 번호가 붙은 단계 타임라인. 모바일은 세로, PC는 가로(steps ≤ 5) */
export default function Timeline({ steps, horizontal = true }: { steps: Step[]; horizontal?: boolean }) {
  const cols = steps.length === 5 ? "md:grid-cols-5" : steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4";
  return (
    <ol className={`relative grid gap-8 ${horizontal ? `${cols} md:gap-6` : ""}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="reveal relative flex gap-5 md:flex-col md:gap-0">
          {/* 연결선 */}
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute top-14 bottom-[-2rem] left-[27px] w-px bg-gold/40 ${horizontal ? "md:top-[27px] md:right-[-1.5rem] md:bottom-auto md:left-16 md:h-px md:w-auto" : ""}`}
            />
          )}
          <span
            aria-hidden="true"
            className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory font-display text-2xl font-semibold text-gold-dark"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className={horizontal ? "md:mt-5" : ""}>
            <h3 className="text-lg font-bold text-navy">
              <span className="sr-only">{i + 1}단계. </span>
              {s.title}
            </h3>
            <p className="mt-2 text-[15px] text-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
