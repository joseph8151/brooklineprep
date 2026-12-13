# BROOKLINE PREP (브룩라인 프렙) 공식 홈페이지

> **From Grade 1 to AP.** — 국제학교 · 해외 커리큘럼 학생 대상 프리미엄 1:1 튜터링

Next.js(App Router) + TypeScript + Tailwind CSS로 만든 **정적 사이트**입니다. 서버 · DB · 로그인 · 결제 기능이 없으며, 문의는 전화 · 문자로만 받습니다.

---

## 📝 나중에 채워야 할 TODO 목록

모든 값은 **`src/config/site.ts` 한 파일**에서만 수정합니다. 수정 후 다시 배포하면 사이트 전체에 반영됩니다.

| # | 항목 | 위치 (`src/config/site.ts`) | 비어 있을 때 동작 |
|---|---|---|---|
| 1 | **대표 휴대폰 번호** | `phone: "010-0000-0000"` | 플레이스홀더 번호가 보임 → **배포 전 반드시 변경** |
| 2 | **도메인** | `domain: "https://www.example.com"` (끝에 `/` 없이) | canonical · OG · sitemap · robots가 example.com을 가리킴 → **배포 전 반드시 변경** |
| 3 | **네이버 블로그 URL (5개)** | `blogs[].url` | URL이 빈 블로그는 카드 · 푸터 링크에서 자동으로 숨김. 모두 비면 홈의 블로그 섹션도 숨김 |
| 4 | **사업자 정보** | `business.name / ceo / regNo / address` | 모두 비어 있으면 푸터에 표시하지 않음 |
| 5 | **네이버 서치어드바이저 인증 코드** | `naverVerification` | 비어 있으면 `naver-site-verification` 메타 태그를 출력하지 않음 |

그 밖에 `site.ts`에서 바꿀 수 있는 값: 상담 시간(`hours`), 문자 템플릿(`smsTemplate`), 수업료(`pricing.tables`), 수업료 안내 문구(`pricing.notes`), 수업 지역(`areas`).

> 💡 강사 등급(Standard / Senior / Master) 설명은 `src/app/about/page.tsx`의 `grades`에 있습니다. 실제 운영 기준(경력 연수 등)이 정해지면 그에 맞게 다듬어 주세요.

---

## 시작하기

```bash
npm install
```

```bash
npm run dev      # 개발 서버 http://localhost:3000
```

```bash
npm run build    # 정적 빌드 → out/ 폴더 생성
```

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 |
| `npm run build` | 정적 사이트 빌드 (`out/`) |
| `npm run start` | 빌드 결과(`out/`)를 로컬에서 확인 |
| `npm run lint` | 타입 검사 |
| `npm run fonts` | 한글 폰트 서브셋 재생성 (아래 참고) |
| `npm run og` | OG 이미지(`public/og.png`) 재생성 (Playwright 필요) |

---

## Cloudflare 배포

이 저장소는 **Cloudflare Workers(정적 자원)** 와 **Cloudflare Pages** 둘 다로 배포할 수 있습니다.

### A. Workers로 배포 (현재 연결된 방식)
`wrangler.jsonc`에 설정이 들어 있어 별도 설정 없이 동작합니다.

| 항목 | 값 |
|---|---|
| Production branch | `main` |
| Build command | 비워 두거나 `npm run build` |
| Deploy command | `npx wrangler deploy` (기본값) |
| Root directory | `/` |

`wrangler deploy`가 `npm run build`를 먼저 실행한 뒤 `out/` 폴더를 정적 사이트로 올립니다. Worker 이름은 대시보드의 이름과 같아야 합니다 (`wrangler.jsonc`의 `name: "brooklineprep"`). 이름을 바꿨다면 두 곳을 같이 바꿔 주세요.

### B. Pages로 배포

#### 1. 프로젝트 만들기
1. GitHub에 이 저장소를 올립니다.
2. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → 저장소 선택
3. 빌드 설정:

| 항목 | 값 |
|---|---|
| Framework preset | `Next.js (Static HTML Export)` (또는 None) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION` = `22` (권장) |

4. **Save and Deploy** → 몇 분 뒤 `https://<프로젝트명>.pages.dev` 주소로 사이트가 열립니다.
5. 이후 `main` 브랜치에 push할 때마다 자동으로 다시 배포됩니다.

`public/_headers` 파일이 정적 자원(`/_next/static/*`)에 장기 캐시 헤더를 설정합니다.

### 도메인 연결
1. Worker → **Settings → Domains & Routes → Add → Custom domain** (Pages라면 **Custom domains → Set up a custom domain**) → `www.도메인` 입력
2. 도메인이 Cloudflare에 등록되어 있으면 DNS가 자동 설정됩니다. 다른 곳(가비아 등)에서 관리 중이면 안내되는 `CNAME` 레코드(`www` → `<프로젝트명>.pages.dev`)를 그 DNS에 추가합니다.
3. 루트 도메인(`도메인.com`)도 쓰려면 같이 추가하고, **Rules → Redirect Rules**로 `www`로 리다이렉트하는 것을 권장합니다.
4. `src/config/site.ts`의 `domain`을 실제 주소(예: `https://www.brooklineprep.co.kr`)로 바꾼 뒤 다시 배포합니다.

### 네이버 서치어드바이저 등록
1. https://searchadvisor.naver.com 접속 → 네이버 로그인 → **웹마스터 도구**
2. **사이트 등록**에 `https://www.도메인` 입력
3. 소유 확인 방법에서 **HTML 태그**를 선택 → 표시되는 `<meta name="naver-site-verification" content="XXXX">`의 **`content` 값(XXXX)만** 복사
4. `src/config/site.ts` → `naverVerification: "XXXX"` 입력 → push(재배포) → 배포 완료 후 서치어드바이저에서 **소유 확인**
5. **요청 → 사이트맵 제출**: `https://www.도메인/sitemap.xml`
6. **검증 → robots.txt**로 수집 허용 상태 확인
7. (선택) **요청 → 웹 페이지 수집**에 주요 페이지 URL을 직접 요청하면 노출이 빨라집니다.

> Google도 원하면 [Search Console](https://search.google.com/search-console)에서 같은 방식으로 sitemap을 제출하세요.

---

## 폴더 구조

```
src/
  app/                  # 페이지 (App Router)
    layout.tsx  page.tsx  not-found.tsx
    about/  programs/(us-curriculum|us-advanced|ap-ib-igcse|level-test)/
    pricing/  areas/  process/  resources/  faq/  contact/
    sitemap.ts  robots.ts  globals.css
  components/           # Header, Footer, MobileContactBar, Logo, SectionTitle, ProgramCard,
                        # PriceTable, Timeline, FaqAccordion, CtaBanner, StatStrip, PageHero,
                        # ContactLinks(전화·문자 버튼), PhoneCopy(번호 복사), JsonLd ...
  config/site.ts        # ★ 연락처 · 링크 · 가격 · 지역 등 모든 설정값
  content/              # 프로그램 · FAQ · 진행 과정 등 페이지 문구
  lib/contact.ts        # tel: / sms: 링크 생성 (iOS / Android 구분)
  lib/seo.ts            # 페이지별 title · description · OG · Twitter 메타
public/
  og.png  favicon.svg  _headers  fonts/(한글 서브셋 폰트)
scripts/
  generate-og.mjs  subset-fonts.mjs
```

---

## 동작 방식 메모

### 전화 · 문자
- 전화: `tel:01012345678`
- 문자: Android/표준 `sms:번호?body=…`, iOS `sms:번호&body=…` — 페이지가 열리면 기기를 감지해 자동으로 맞는 형식으로 바꿉니다. 본문에는 `smsTemplate`이 URL 인코딩되어 들어갑니다.
- 모바일 하단에 `전화하기 | 문자 보내기` 바가 항상 고정되며, 바가 내용을 가리지 않도록 하단 여백이 들어가 있습니다.
- `/contact`에서 PC는 번호를 클릭하면 복사되고, 모바일은 탭하면 전화가 연결됩니다.

### 폰트
- 본문 Pretendard, 제목 Noto Serif KR, 영문 디스플레이 Cormorant Garamond — 모두 self-host, `font-display: swap`.
- 첫 화면 속도를 위해 사이트에 쓰인 글자만 담은 **서브셋 폰트**(`public/fonts/`, 약 200KB)를 먼저 사용합니다. 문구를 많이 바꿨다면 `npm run fonts`로 다시 만들어 커밋하세요. 다시 만들지 않아도 서브셋에 없는 글자는 전체 폰트로 자동 대체되어 깨지지 않습니다.

### SEO
- 페이지별 고유 title · description · canonical · Open Graph · Twitter 카드
- `sitemap.xml`, `robots.txt` 자동 생성 (`domain` 값 기준)
- JSON-LD `EducationalOrganization` (리뷰 · 평점 스키마 없음)
- 페이지당 h1 1개

### 콘텐츠 원칙 (수정 시에도 지켜 주세요)
- 가짜 후기 · 통계 · 합격 실적 금지, "성적 보장 · 100% · 1등" 같은 과장 표현 금지
- 다른 학원 · 학교 · 시험 기관 로고 사용 금지 (이름은 텍스트로만, 제휴처럼 보이지 않게)
- 실제 인물 · 스톡 인물 사진 금지, 학생 개인정보 예시 금지
- 문의 폼 · 회원가입 · 온라인 결제 · 계좌번호 노출 금지
