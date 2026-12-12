import Link from "next/link";
import { site } from "@/config/site";

type Props = {
  /** 어두운 배경 위에 놓일 때 */
  dark?: boolean;
  showWordmark?: boolean;
  className?: string;
};

/** 원형 골드 라인 안의 BP 모노그램 + EST. 연도 */
export function LogoMark({ size = 44, dark = false }: { size?: number; dark?: boolean }) {
  const ink = dark ? "#FFFDF8" : "#0B1A33";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#C5A35A" strokeWidth="1.6" />
      <circle cx="32" cy="32" r="26.5" fill="none" stroke="#C5A35A" strokeWidth="0.6" />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="600"
        fontSize="22"
        letterSpacing="0.5"
        fill={ink}
      >
        BP
      </text>
      <line x1="22" y1="41" x2="42" y2="41" stroke="#C5A35A" strokeWidth="0.6" />
      <text
        x="32"
        y="48.5"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight="600"
        fontSize="5.4"
        letterSpacing="1.2"
        fill="#C5A35A"
      >
        EST. {site.brand.established}
      </text>
    </svg>
  );
}

export default function Logo({ dark = false, showWordmark = true, className = "" }: Props) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 ${className}`}
      aria-label={showWordmark ? undefined : `${site.brand.en} 홈`}
    >
      <LogoMark dark={dark} />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[19px] font-semibold tracking-[0.16em] ${dark ? "text-white" : "text-navy"}`}
          >
            {site.brand.en}
          </span>
          <span className={`mt-1 text-[11px] tracking-[0.3em] ${dark ? "text-gold-light" : "text-gold-dark"}`}>
            {site.brand.ko}
          </span>
          <span className="sr-only">홈</span>
        </span>
      )}
    </Link>
  );
}
