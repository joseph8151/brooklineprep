import { site } from "@/config/site";

const d = site.director;
export const directorLine = `${d.schoolKo} ${d.majorKo} 출신 원장이 직접 운영합니다.`;

/** 원장 프로필 — 학력은 site.ts의 값만 사용 (학교 로고 · 사진 없음) */
export default function DirectorProfile({ dark = false }: { dark?: boolean }) {
  const rule = dark ? "rule-t-dark" : "rule-t";
  return (
    <div className={dark ? "text-white" : "text-ink"}>
      <p className={dark ? "eyebrow-dark" : "eyebrow"}>Director</p>
      <p className={`mt-5 font-display text-[30px] leading-[1.15] font-semibold md:text-[40px] ${dark ? "text-white" : "text-navy"}`}>
        {d.schoolEn}
        <br />
        <span className={`italic ${dark ? "text-gold-light" : "text-gold-dark"}`}>Department of {d.majorEn}</span>
      </p>
      <dl className="mt-8">
        <div className={`${rule} grid grid-cols-[84px_1fr] gap-4 py-4`}>
          <dt className={`text-[13px] font-semibold ${dark ? "text-white/60" : "text-muted"}`}>{d.title}</dt>
          <dd className="font-semibold">{d.name ? `${d.name} ${d.title}` : `브룩라인 프렙 ${d.title}`}</dd>
        </div>
        <div className={`${rule} grid grid-cols-[84px_1fr] gap-4 py-4`}>
          <dt className={`text-[13px] font-semibold ${dark ? "text-white/60" : "text-muted"}`}>학력</dt>
          <dd className="font-semibold">
            {d.schoolKo} {d.majorKo} 졸업
          </dd>
        </div>
        <div className={`${rule} grid grid-cols-[84px_1fr] gap-4 py-4 ${dark ? "border-b border-white/12" : "rule-b"}`}>
          <dt className={`text-[13px] font-semibold ${dark ? "text-white/60" : "text-muted"}`}>운영</dt>
          <dd className="font-semibold">원장 직접 운영</dd>
        </div>
      </dl>
    </div>
  );
}
