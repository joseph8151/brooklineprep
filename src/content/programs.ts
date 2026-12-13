export type Accent = "navy" | "gold" | "crimson";

export type CourseTable = {
  caption: string;
  columns: string[];
  rows: string[][];
};

export type Program = {
  slug: "us-curriculum" | "us-advanced" | "ap-ib-igcse" | "level-test";
  track: string;
  name: string;
  nameKo: string;
  summary: string;
  accent: Accent;
  /** site.pricing.tables[].id */
  priceTableId: string;
  seo: { title: string; description: string };
  intro: string;
  audience: string[];
  courses: CourseTable;
  methods: { title: string; body: string }[];
  /** 킨더 · 저학년 수업 방식 안내 (Track A) */
  earlyYears?: { title: string; intro: string; points: { title: string; body: string }[] };
  disclaimer?: string;
};

export const programs: Program[] = [
  {
    slug: "us-curriculum",
    track: "Track A",
    name: "US Curriculum Math & Science",
    nameKo: "US 커리큘럼 수학 · 과학 (K–12)",
    summary: "킨더 · Grade 1부터 Grade 12까지 국제학교 수학 · 과학",
    accent: "navy",
    priceTableId: "us",
    seo: {
      title: "국제학교 수학 · 과학 과외 (킨더 · US 커리큘럼 K–12)",
      description:
        "국제학교 · 미국 커리큘럼 K–12 수학 · 과학 1:1 과외. 킨더 · Grade 1부터 Calculus · Physics까지 영어 수업 내용을 정확히 이해하도록 돕습니다. 강남 · 서초 · 송파 방문, 전국 화상.",
    },
    intro:
      "미국식 수학 · 과학은 개념을 영어로 설명하고, 풀이 과정을 글로 쓰는 힘을 중요하게 봅니다. 학교 진도와 과제에 맞춰 개념 이해부터 영어 수학 · 과학 용어까지 함께 잡아 드립니다.",
    audience: [
      "국제학교 · 외국인학교에 재학 중인 킨더(K) ~ Grade 12 학생",
      "영어로 수학을 처음 배우기 시작하는 킨더 · Grade 1 학생",
      "해외에서 귀국해 미국식 수업에 공백이 생긴 학생",
      "영어로 진행되는 수학 · 과학 수업 내용을 따라가기 어려운 학생",
      "학교 시험 · 과제 · 프로젝트를 꼼꼼하게 관리받고 싶은 학생",
    ],
    courses: {
      caption: "학년별 과정",
      columns: ["학년", "수학", "과학"],
      rows: [
        ["K–Grade 2", "수 감각, 덧셈 · 뺄셈, 영어 수학 용어", "관찰 · 탐구 중심 Science"],
        ["Grade 3–5", "곱셈 · 나눗셈, 분수 · 소수, 문장제", "Life / Earth / Physical Science"],
        ["Grade 6–8", "Pre-Algebra, Algebra 1, 기초 Geometry", "통합과학, 실험 리포트"],
        [
          "Grade 9–12",
          "Algebra 2, Geometry, Precalculus, Calculus, Statistics",
          "Biology, Chemistry, Physics (Honors)",
        ],
      ],
    },
    methods: [
      { title: "학교 진도 연동", body: "학교 교재 · 과제 · 시험 일정에 맞춰 수업 계획을 세웁니다." },
      { title: "영어 · 한국어 설명", body: "학생에게 필요한 만큼 한국어 설명을 더해 개념을 확실히 이해시킵니다." },
      { title: "풀이 과정 쓰기", body: "답만이 아니라 풀이와 근거를 영어로 쓰는 연습을 함께 합니다." },
      { title: "월간 리포트", body: "매달 진도 · 강점 · 보완점 · 다음 목표를 정리해 보내드립니다." },
    ],
    earlyYears: {
      title: "킨더 · Grade 1–2는 이렇게 수업합니다",
      intro:
        "어린 학생에게 첫 수학 수업은 '수학이 재미있다'는 경험이 가장 중요합니다. 아이의 집중 시간과 속도에 맞춰 차분하고 따뜻하게 진행합니다.",
      points: [
        { title: "짧은 활동 단위", body: "회당 60분 수업을 아이의 집중 시간에 맞춰 여러 개의 짧은 활동으로 나눠 구성합니다." },
        { title: "손으로 만지는 수학", body: "블록 · 카드 같은 교구로 수와 도형을 직접 만지고 옮기며 개념을 익힙니다." },
        { title: "영어 수학 표현", body: "count, more · less, add, shapes처럼 학교 수업에서 쓰는 표현을 자연스럽게 말해 봅니다." },
        { title: "칭찬과 작은 성공", body: "작은 목표를 하나씩 해내며 자신감을 쌓고, 변화는 월간 리포트로 학부모님께 전해 드립니다." },
      ],
    },
  },
  {
    slug: "us-advanced",
    track: "Track A+",
    name: "US Advanced",
    nameKo: "미국 교과 확장",
    summary: "Algebra · Physics · AMC · SAT Math",
    accent: "navy",
    priceTableId: "us",
    seo: {
      title: "미국 수학 · 알지브라 · 물리 · AMC · SAT Math 과외",
      description:
        "Pre-Algebra부터 Calculus까지 미국 수학 코스, US Physics · Science, AMC 8 · 10 · 12, SAT Math · SSAT · ISEE 수학 1:1 과외. 브룩라인 프렙.",
    },
    intro:
      "학교 진도를 넘어 다음 단계를 준비하는 학생을 위한 과정입니다. 미국 수학 코스 선행, 물리 · 과학 심화, 수학 경시와 표준화 시험 수학까지 목표에 맞춰 설계합니다.",
    audience: [
      "Algebra · Geometry · Precalculus 등 다음 코스를 미리 준비하려는 학생",
      "AMC · MATHCOUNTS 스타일 수학 경시에 도전하려는 학생",
      "SAT · SSAT · ISEE · MAP 수학 점수를 준비하는 학생",
      "Science Fair · 연구 보고서 작성 도움이 필요한 학생",
    ],
    courses: {
      caption: "코스 구성",
      columns: ["분야", "내용"],
      rows: [
        ["US Math 코스", "Pre-Algebra → Algebra 1 → Geometry → Algebra 2 → Precalculus → Calculus"],
        ["US Physics 코스", "Conceptual Physics, Algebra-based Physics, Calculus-based 준비"],
        ["US Science 코스", "Earth / Life / Physical Science, Chemistry, Biology"],
        ["수학 경시", "AMC 8 · 10 · 12, MATHCOUNTS 스타일"],
        ["입학 · 표준화 시험 수학", "SAT Math, SSAT · ISEE Quantitative, MAP Growth Math"],
        ["과학 탐구", "Science Fair, 실험 · 연구 보고서 지도"],
      ],
    },
    methods: [
      { title: "목표 역산 설계", body: "코스 배치 · 대회 · 시험 일정에서 거꾸로 계산해 학습 계획을 세웁니다." },
      { title: "개념 + 문제 해결", body: "탄탄한 개념 위에 유형별 문제 해결 전략을 쌓습니다." },
      { title: "실전 연습", body: "시험 형식에 맞춘 연습과 오답 분석으로 실수를 줄입니다." },
      { title: "월간 리포트", body: "매달 진도 · 강점 · 보완점 · 다음 목표를 정리해 보내드립니다." },
    ],
  },
  {
    slug: "ap-ib-igcse",
    track: "Track B",
    name: "AP · IB · IGCSE",
    nameKo: "AP · IB · IGCSE 프리미엄",
    summary: "시험 대비 · IA 지도 · 고득점 목표",
    accent: "gold",
    priceTableId: "apibigcse",
    seo: {
      title: "AP · IB · IGCSE 수학 · 과학 과외",
      description:
        "AP Calculus · Physics · Chemistry, IB DP Math AA/AI · Sciences IA 지도, IGCSE Math · Science 1:1 과외. 검증된 선생님이 시험 대비부터 IA · EE 코칭까지 함께합니다.",
    },
    intro:
      "AP · IB · IGCSE는 과목 이해와 함께 시험 형식 · 채점 기준을 정확히 아는 것이 중요합니다. 해당 과정을 깊이 이해하는 선생님이 개념, 기출 유형, 내부평가까지 체계적으로 준비합니다.",
    audience: [
      "AP 과목을 수강 중이거나 AP 시험을 준비하는 학생",
      "IB MYP · DP 수학 · 과학 수업과 Paper · IA를 준비하는 학생",
      "IGCSE 수학 · 과학 (Core / Extended) 시험을 준비하는 학생",
      "목표 점수에 맞춘 체계적인 계획이 필요한 학생",
    ],
    courses: {
      caption: "과정별 과목",
      columns: ["과정", "과목", "지도 범위"],
      rows: [
        [
          "AP",
          "Calculus AB/BC, Statistics, Precalculus, Physics 1 · 2 · C, Chemistry, Biology, Environmental Science",
          "개념 · FRQ · MCQ 대비, 실전 모의고사",
        ],
        [
          "IB",
          "MYP Math · Sciences, DP Math AA/AI (SL · HL), Physics, Chemistry, Biology",
          "Paper 대비 · IA 지도 · EE 방향 코칭",
        ],
        [
          "IGCSE",
          "Mathematics (Core/Extended), Additional Math, Physics, Chemistry, Biology, Combined Science",
          "학교 진도 · 기출 유형 · 시험 대비",
        ],
      ],
    },
    methods: [
      { title: "채점 기준 중심", body: "Mark scheme · rubric을 기준으로 답안 작성법을 연습합니다." },
      { title: "기출 유형 분석", body: "과목별 기출 유형을 분석해 약한 영역을 집중 보완합니다." },
      { title: "IA · EE 코칭", body: "주제 선정과 구조 잡기를 돕고, 학생이 직접 쓰도록 방향을 코칭합니다." },
      { title: "월간 리포트", body: "매달 진도 · 강점 · 보완점 · 다음 목표를 정리해 보내드립니다." },
    ],
  },
  {
    slug: "level-test",
    track: "Track C",
    name: "Level Test Prep",
    nameKo: "사고력 수학 레벨테스트 대비",
    summary: "소마 · 필즈 · 황소 레벨테스트 대비",
    accent: "crimson",
    priceTableId: "us",
    seo: {
      title: "소마 · 필즈 · 황소 레벨테스트 대비",
      description:
        "소마 · 필즈 · 황소 등 사고력 수학 레벨테스트 대비 1:1 수업. 테스트 일정을 역산한 유형별 집중 계획과 자체 제작 교재, 실전 모의고사로 준비합니다.",
    },
    intro:
      "사고력 수학 레벨테스트는 교과 진도보다 규칙 찾기, 공간 감각, 논리적 설명 같은 사고 과정을 봅니다. 테스트 날짜를 기준으로 남은 기간을 역산해 유형별로 준비합니다.",
    audience: [
      "7세 · 예비초 ~ 초등 6학년 학생",
      "사고력 수학 학원 레벨테스트를 앞둔 학생",
      "교과 심화와 서술형 문제 해결력을 키우고 싶은 학생",
      "예비 중등으로 선행과 심화를 함께 준비하는 학생",
    ],
    courses: {
      caption: "연령별 과정",
      columns: ["대상", "내용", "기간"],
      rows: [
        ["7세 · 예비초 ~ 초3", "규칙 찾기, 공간 · 쌓기나무, 도형 조작, 관찰 · 논리", "4–8주 집중 패키지"],
        ["초3 ~ 초6", "교과 심화 + 사고력 서술형", "테스트 일정 역산 8–12주"],
        ["예비 중등", "중등 선행 + 심화 문제 해결력, 실전 모의고사", "목표 일정에 맞춰 설계"],
      ],
    },
    methods: [
      { title: "일정 역산 계획", body: "테스트 날짜에서 거꾸로 계산해 주차별 학습 계획을 세웁니다." },
      { title: "유형별 집중", body: "규칙 · 공간 · 도형 · 논리 등 유형별로 약한 부분을 집중 보완합니다." },
      { title: "자체 제작 교재", body: "자체 제작 레벨테스트 대비 교재(블러섬북스)를 활용합니다." },
      { title: "실전 모의고사", body: "실제와 비슷한 형식의 모의고사로 시간 관리까지 연습합니다." },
    ],
    disclaimer:
      "본 과정은 각 학원의 입학 · 레벨테스트 대비를 돕는 사설 수업이며, 해당 학원과 제휴 관계가 아닙니다.",
  },
];

export const getProgram = (slug: Program["slug"]) => programs.find((p) => p.slug === slug)!;

export const accentBar: Record<Accent, string> = {
  navy: "bg-navy",
  gold: "bg-gold",
  crimson: "bg-crimson",
};
