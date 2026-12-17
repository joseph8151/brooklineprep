/**
 * 브룩라인 프렙 — 사이트 전체 설정
 *
 * 연락처 · 링크 · 가격 · 지역 등 바뀔 수 있는 값은 모두 이 파일에서만 관리합니다.
 * "TODO" 표시가 있는 값은 실제 정보로 바꿔 주세요. (README.md의 TODO 목록 참고)
 */

export type PriceRow = {
  /** 수업 방식 (예: 화상, 방문 — 일반 지역) */
  mode: string;
  standard: number;
  senior: number;
  master: number;
};

export type PriceTable = {
  id: string;
  title: string;
  subtitle: string;
  rows: PriceRow[];
};

export type Blog = {
  name: string;
  description: string;
  url: string;
};

export const site = {
  brand: {
    ko: "브룩라인 프렙",
    en: "BROOKLINE PREP",
    slogan: "From Grade 1 to AP.",
    established: "2026",
  },

  /** 원장 프로필 — 학력 외 경력은 사실인 것만 추가하세요 */
  director: {
    title: "원장",
    name: "", // TODO: 원장님 성함 (비워 두면 '원장'으로만 표시)
    schoolKo: "미국 위스콘신 대학교",
    schoolEn: "University of Wisconsin",
    majorKo: "물리학과",
    majorEn: "Physics",
  },

  domain: "https://www.example.com", // TODO: 실제 도메인 (끝에 / 없이)

  phone: "010-0000-0000", // TODO: 대표 휴대폰 번호

  hours: {
    call: "10:00–21:00",
    sms: "24시간 접수",
    smsNote: "상담 시간 내 1시간 이내 답장",
  },

  smsTemplate:
    "[브룩라인 프렙 상담 문의]\n학생 학년/학교:\n원하는 과목:\n방문 또는 화상 (방문이면 지역):\n희망 요일/시간:",

  /** URL이 비어 있는 블로그는 화면에 표시되지 않습니다. */
  blogs: [
    { name: "AP · IB · IGCSE 전문", description: "AP · IB · IGCSE 과목별 학습 전략과 시험 정보", url: "" }, // TODO
    { name: "미국 수학 · 물리 · 과학", description: "국제학교 · 미국 커리큘럼 수학 · 과학 학습 가이드", url: "" }, // TODO
    { name: "사고력 수학 레벨테스트", description: "사고력 수학 레벨테스트 유형과 준비 방법", url: "" }, // TODO
    { name: "지역 수업 안내", description: "지역별 방문 수업 · 화상 수업 안내", url: "" }, // TODO
    { name: "학부모 정보 · 공부법", description: "학부모님을 위한 교육 정보와 공부법", url: "" }, // TODO
  ] satisfies Blog[] as Blog[],

  /** 사업자 등록 후 기입. 모든 값이 비어 있으면 푸터에 표시하지 않습니다. */
  business: {
    name: "", // TODO: 상호
    ceo: "", // TODO: 대표자
    regNo: "", // TODO: 사업자등록번호
    address: "", // TODO: 사업장 주소
  },

  /** 수업료 (1시간 · 60분 기준, 단위: 원) */
  pricing: {
    unit: "1시간(60분)",
    tables: [
      {
        id: "us",
        title: "Track A · A+ · C",
        subtitle: "US 커리큘럼 · 미국 교과 확장 · 사고력 수학 레벨테스트",
        rows: [
          { mode: "화상", standard: 85000, senior: 90000, master: 95000 },
          { mode: "방문 — 일반 지역", standard: 85000, senior: 90000, master: 95000 },
          { mode: "방문 — 핵심 지역", standard: 90000, senior: 95000, master: 100000 },
        ],
      },
      {
        id: "apibigcse",
        title: "Track B",
        subtitle: "AP · IB · IGCSE",
        rows: [
          { mode: "화상", standard: 120000, senior: 130000, master: 140000 },
          { mode: "방문 — 일반 지역", standard: 120000, senior: 130000, master: 140000 },
          { mode: "방문 — 핵심 지역", standard: 125000, senior: 135000, master: 150000 },
        ],
      },
    ] satisfies PriceTable[] as PriceTable[],
    notes: [
      "핵심 지역: 강남 · 서초 · 송파 (지역 구분은 운영에 따라 바뀔 수 있습니다)",
      "권장 수업 시간: K–Grade 5 회당 60분, Grade 6 이상 · AP · IB · IGCSE 회당 90–120분",
      "결제: 4회 단위 선결제 · 계좌이체",
      "왕복 2시간 이상 원거리 방문은 출장비를 별도로 협의합니다",
    ],
  },

  areas: {
    now: ["강남", "서초", "송파"],
    nowDetail: ["대치", "도곡", "개포", "반포", "잠실"],
    next: ["용산", "한남", "목동", "마포"],
    later: ["판교", "분당", "송도", "일산", "평촌", "동탄", "광교"],
    online: ["전국", "해외"],
  },

  naverVerification: "", // TODO: 네이버 서치어드바이저 인증 코드 (content 값만)
};

/** 가격표 id로 최저 · 최고 금액을 구합니다. */
export function priceRange(tableId: string) {
  const table = site.pricing.tables.find((t) => t.id === tableId);
  if (!table) return { min: 0, max: 0 };
  const values = table.rows.flatMap((r) => [r.standard, r.senior, r.master]);
  return { min: Math.min(...values), max: Math.max(...values) };
}

export function formatWon(n: number) {
  return n.toLocaleString("ko-KR");
}

export function formatRange(tableId: string) {
  const { min, max } = priceRange(tableId);
  return `${formatWon(min)}–${formatWon(max)}원`;
}

export const activeBlogs = () => site.blogs.filter((b) => b.url.trim() !== "");

export const hasBusinessInfo = () =>
  Object.values(site.business).some((v) => v.trim() !== "");
