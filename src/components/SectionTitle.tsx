type Props = {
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
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>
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
