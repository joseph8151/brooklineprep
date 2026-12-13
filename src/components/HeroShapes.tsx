/** 하위 페이지 히어로 장식 — 블록 · 원 · 별 · 삼각형 (저학년부터 고학년까지 아우르는 부드러운 도형) */
export default function HeroShapes({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 340" className={className} aria-hidden="true" focusable="false" fill="none" style={{ fontFeatureSettings: "\"lnum\" 1" }}>
      <circle cx="220" cy="170" r="128" fill="#F6EFDC" />
      <circle cx="220" cy="170" r="128" stroke="#C5A35A" strokeOpacity="0.5" strokeDasharray="2 7" />
      {/* 쌓기 블록 */}
      <rect x="120" y="196" width="54" height="54" rx="10" fill="#0B1A33" />
      <rect x="178" y="196" width="54" height="54" rx="10" fill="#FFFFFF" stroke="#C5A35A" strokeWidth="1.5" />
      <rect x="149" y="138" width="54" height="54" rx="10" fill="#C5A35A" />
      <text x="147" y="231" textAnchor="middle" fill="#ECD290" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="26" fontWeight="600">1</text>
      <text x="205" y="231" textAnchor="middle" fill="#0B1A33" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="26" fontWeight="600">+</text>
      <text x="176" y="173" textAnchor="middle" fill="#FFFFFF" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="24" fontWeight="600" fontStyle="italic">x</text>
      {/* 삼각형 · 원 */}
      <path d="M268 250 L300 196 L332 250 Z" fill="#F8ECEA" stroke="#8C1D2C" strokeOpacity="0.55" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="290" cy="112" r="22" fill="#EAF0F8" stroke="#0B1A33" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M276 112 h28 M290 98 v28" stroke="#0B1A33" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      {/* 별 */}
      <path d="M118 84 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2z" fill="#ECD290" />
      <circle cx="80" cy="150" r="5" fill="#C5A35A" opacity="0.7" />
      <circle cx="330" cy="60" r="4" fill="#8C1D2C" opacity="0.5" />
      <path d="M60 270 q 30 -40 60 0 t 60 0" stroke="#C5A35A" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
