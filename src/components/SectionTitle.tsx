type Props = {
  /** (사용하지 않음 — 이전 버전 호환용) */
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
};

/** 영문 eyebrow → 한글 제목 → 골드 라인 */
export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  as: Tag = "h2",
  className = "",
}: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>
      <Tag className={`mt-3 text-[26px] font-bold tracking-[-0.01em] md:text-[34px] ${dark ? "text-white" : "text-navy"}`}>
        {title}
      </Tag>
      <span className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      {description && (
        <p className={`mt-5 text-[15px] leading-relaxed md:text-base ${dark ? "text-white/75" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
