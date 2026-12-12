/** 추상 라인 일러스트 (컴퍼스 원호 · 좌표 격자 · 궤도) — 사진 대신 사용 */
export default function LinePattern({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" focusable="false" fill="none">
      <g stroke="#C5A35A" strokeWidth="0.8">
        <circle cx="200" cy="200" r="150" opacity="0.55" />
        <circle cx="200" cy="200" r="110" opacity="0.4" />
        <circle cx="200" cy="200" r="70" opacity="0.35" />
        <ellipse cx="200" cy="200" rx="170" ry="60" opacity="0.4" transform="rotate(-28 200 200)" />
        <ellipse cx="200" cy="200" rx="170" ry="60" opacity="0.25" transform="rotate(32 200 200)" />
        <line x1="20" y1="200" x2="380" y2="200" opacity="0.3" />
        <line x1="200" y1="20" x2="200" y2="380" opacity="0.3" />
        <path d="M60 330 Q 200 60 340 330" opacity="0.45" />
        <path d="M50 120 L 350 300" opacity="0.2" strokeDasharray="3 6" />
      </g>
      <g fill="#ECD290">
        <circle cx="200" cy="200" r="3" />
        <circle cx="350" cy="200" r="2.4" opacity="0.8" />
        <circle cx="134" cy="99" r="2" opacity="0.7" />
        <circle cx="200" cy="195" r="0" />
        <circle cx="285" cy="292" r="2.4" opacity="0.7" />
      </g>
      <text x="240" y="70" fill="#ECD290" opacity="0.55" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="18" fontStyle="italic">
        f(x) = ∫ dx
      </text>
      <text x="40" y="372" fill="#ECD290" opacity="0.4" fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="15" fontStyle="italic">
        F = ma
      </text>
    </svg>
  );
}
