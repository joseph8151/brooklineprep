type Props = {
  /** 에디토리얼 섹션 번호 (예: "01") */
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
  index,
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
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`${dark ? "eyebrow-dark" : "eyebrow"} ${center ? "justify-center" : ""} flex items-center gap-3`}>
        {index && (
          <>
            <span className={`font-display text-[15px] tracking-normal normal-case ${dark ? "text-gold-light" : "text-gold-dark"}`}>
              {index}
            </span>
            <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-gold-light/50" : "bg-gold/60"}`} />
          </>
        )}
        <span>{eyebrow}</span>
      </p>
      <Tag
        className={`mt-3 text-[26px] font-bold md:text-[34px] ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </Tag>
      <span className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      {description && (
        <p className={`mt-5 ${dark ? "text-white/80" : "text-muted"}`}>{description}</p>
      )}
    </div>
  );
}
