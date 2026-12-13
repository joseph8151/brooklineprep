/**
 * 홈 히어로 일러스트 — 킨더(K)의 쌓기 블록에서 시작해 AP 졸업모까지 올라가는 성장 경로
 * (사진 대신 사용하는 라인 일러스트)
 */
const stops = [
  { x: 108, y: 300, label: "K" },
  { x: 132, y: 270, label: "G1" },
  { x: 190, y: 238, label: "G5" },
  { x: 248, y: 186, label: "G8" },
  { x: 300, y: 128, label: "G12" },
];

export default function JourneyIllustration({ className = "" }: { className?: string }) {
  const serif = "'Cormorant Garamond', Georgia, serif";
  return (
    <svg viewBox="0 0 420 400" className={className} role="img" aria-labelledby="journey-title" fill="none" style={{ fontFeatureSettings: "\"lnum\" 1" }}>
      <title id="journey-title">킨더(K)부터 Grade 1, 5, 8, 12를 거쳐 AP까지 이어지는 학습 성장 경로</title>

      {/* 배경 원 */}
      <circle cx="230" cy="210" r="170" fill="#142A52" opacity="0.55" />
      <circle cx="230" cy="210" r="170" stroke="#C5A35A" strokeOpacity="0.35" strokeDasharray="2 8" />

      {/* 경로 */}
      <path
        d="M40 344 C 90 310, 110 280, 132 270 S 175 250, 190 238 S 230 205, 248 186 S 285 145, 300 128 S 340 80, 352 70"
        stroke="#ECD290"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
      />

      {/* 쌓기 블록 (킨더) */}
      <g>
        <rect x="22" y="330" width="34" height="34" rx="7" fill="#C5A35A" />
        <rect x="58" y="330" width="34" height="34" rx="7" fill="#FFFDF8" />
        <rect x="40" y="294" width="34" height="34" rx="7" fill="#8C1D2C" />
        <text x="39" y="353" textAnchor="middle" fill="#0B1A33" fontFamily={serif} fontSize="18" fontWeight="600">A</text>
        <text x="75" y="353" textAnchor="middle" fill="#0B1A33" fontFamily={serif} fontSize="18" fontWeight="600">B</text>
        <text x="57" y="317" textAnchor="middle" fill="#FFFDF8" fontFamily={serif} fontSize="18" fontWeight="600">1</text>
      </g>

      {/* 마일스톤 */}
      {stops.map((s) => (
        <g key={s.label}>
          <circle cx={s.x} cy={s.y} r="15" fill="#0B1A33" stroke="#C5A35A" strokeWidth="1.5" />
          <text x={s.x} y={s.y + 4.5} textAnchor="middle" fill="#ECD290" fontFamily={serif} fontSize="13" fontWeight="600">
            {s.label}
          </text>
        </g>
      ))}

      {/* 중간 기호들 */}
      <text x="150" y="214" fill="#ECD290" opacity="0.7" fontFamily={serif} fontSize="20" fontStyle="italic">½</text>
      <text x="198" y="160" fill="#ECD290" opacity="0.6" fontFamily={serif} fontSize="20" fontStyle="italic">x²</text>
      <text x="318" y="196" fill="#ECD290" opacity="0.55" fontFamily={serif} fontSize="20" fontStyle="italic">∫</text>
      <g stroke="#ECD290" strokeOpacity="0.6" strokeWidth="1.2">
        <ellipse cx="102" cy="170" rx="22" ry="8" />
        <ellipse cx="102" cy="170" rx="22" ry="8" transform="rotate(60 102 170)" />
        <ellipse cx="102" cy="170" rx="22" ry="8" transform="rotate(-60 102 170)" />
      </g>
      <circle cx="102" cy="170" r="3" fill="#ECD290" />

      {/* AP 졸업모 */}
      <g transform="translate(352 64)">
        <circle r="34" fill="#C5A35A" />
        <path d="M-20 -4 L0 -14 L20 -4 L0 6 Z" fill="#0B1A33" />
        <path d="M-11 1 v9 c0 4 22 4 22 0 v-9" fill="#0B1A33" />
        <path d="M20 -4 v12" stroke="#0B1A33" strokeWidth="1.6" strokeLinecap="round" />
        <text y="26" textAnchor="middle" fill="#0B1A33" fontFamily={serif} fontSize="12" fontWeight="700" letterSpacing="1">AP</text>
      </g>

      {/* 반짝임 */}
      <path d="M380 150 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ECD290" />
      <path d="M150 96 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" fill="#ECD290" opacity="0.8" />
      <circle cx="270" cy="300" r="3" fill="#C5A35A" />
      <circle cx="380" cy="260" r="2.5" fill="#ECD290" opacity="0.7" />
    </svg>
  );
}
