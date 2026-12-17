import Link from "next/link";
import { activeBlogs, formatRange, site } from "@/config/site";
import { programs } from "@/content/programs";
import { homeSteps, whyBrookline } from "@/content/common";
import { pageMeta } from "@/lib/seo";
import SectionTitle from "@/components/SectionTitle";
import ProgramIndex from "@/components/ProgramIndex";
import StatStrip from "@/components/StatStrip";
import Timeline from "@/components/Timeline";
import BlogCards from "@/components/BlogCards";
import CtaBanner from "@/components/CtaBanner";
import DirectorProfile from "@/components/DirectorProfile";
import CourseLadder from "@/components/CourseLadder";
import GradeBands from "@/components/GradeBands";
import PainPoints from "@/components/PainPoints";
import WhyDifferent from "@/components/WhyDifferent";
import FirstCall from "@/components/FirstCall";
import { CallLink, SmsLink } from "@/components/ContactLinks";

export const metadata = pageMeta({
  title: `${site.brand.ko} | 강남 국제학교 수학 · 과학 · AP · IB · IGCSE 1:1 과외`,
  description:
    "킨더 · Grade 1부터 국제학교 수학 · 물리 · 과학, AP · IB · IGCSE, 소마 · 필즈 · 황소 사고력 수학 레벨테스트까지. 미국 위스콘신 대학교 물리학과 출신 원장이 운영하며, 검증된 선생님이 방문 또는 화상으로 1:1 수업합니다. 강남 · 서초 · 송파 방문 · 전국 화상.",
  path: "/",
  absolute: true,
});

const stats = [
  { value: "3 Tracks", label: "US K–12 · AP/IB/IGCSE · 레벨테스트" },
  { value: "K–12", label: "킨더부터 Grade 12까지" },
  { value: "1 : 1", label: "방문 · 화상 맞춤 수업" },
  { value: "Monthly", label: "매달 학습 리포트" },
];

export default function HomePage() {
  const hasBlogs = activeBlogs().length > 0;

  return (
    <>
      {/* ① 히어로 */}
      <section className="navy-panel watermark-b">
        <div className="container-x grid gap-14 pt-14 pb-16 md:pt-24 md:pb-24 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20">
          <div>
            <p className="eyebrow-dark">Premium 1:1 Tutoring · Gangnam</p>
            <h1 className="mt-6 font-display text-[54px] leading-[1] font-semibold tracking-[-0.015em] text-white sm:text-[68px] md:text-[84px]">
              From Grade 1
              <br />
              <span className="text-gold-light italic">to AP.</span>
            </h1>
            <p className="mt-8 max-w-lg font-serif text-[19px] leading-[1.6] font-bold text-white md:text-[22px]">
              킨더의 첫 수학부터 AP 시험까지,
              <br />
              우리 아이에게 맞는 선생님 한 명을 찾아드립니다.
            </p>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.8] text-white/75 md:text-base">
              국제학교 수학 · 물리 · 과학, AP · IB · IGCSE, 사고력 수학 레벨테스트까지. 검증된 선생님이 방문 또는 화상으로
              1:1 수업하고, 전담 매니저가 매달 진행 상황을 확인합니다.
            </p>
            <p className="mt-7 flex items-center gap-3 text-[14px] font-semibold text-gold-light">
              <span aria-hidden className="h-px w-8 bg-gold" />
              원장 · {site.director.schoolEn}, {site.director.majorEn}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallLink className="btn-on-dark" />
              <SmsLink className="btn-outline-on-dark" />
            </div>
          </div>
          <CourseLadder dark />
        </div>
      </section>

      {/* 핵심 숫자 */}
      <section aria-label="브룩라인 프렙 한눈에 보기" className="rule-b">
        <div className="container-x">
          <StatStrip stats={stats} />
        </div>
      </section>

      {/* 원장 소개 */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="reveal">
            <SectionTitle
              eyebrow="Led by a Physicist"
              title={`${site.director.schoolKo} ${site.director.majorKo} 출신 원장이 운영합니다`}
            />
            <div className="prose-ko mt-8 text-[16px] leading-[1.9] md:text-[17px]">
              <p>
                물리학은 수학을 언어로 쓰는 학문입니다. 공식을 외우는 대신 <strong className="font-semibold text-navy">왜 그렇게 되는지 설명하고, 영어로 풀어내는</strong> 미국식 수업을 직접 공부한 원장이 그 기준으로 브룩라인 프렙을 운영합니다.
              </p>
              <p>
                국제학교 수학 · 물리 · 과학에서 아이들이 막히는 지점은 계산보다 개념과 표현인 경우가 많습니다. 그래서 선생님을 고를 때도 &lsquo;얼마나 잘 아는가&rsquo;보다 &lsquo;얼마나 잘 설명하는가&rsquo;를 먼저 봅니다.
              </p>
            </div>
            <Link href="/about/" className="text-link mt-8 inline-block">원장 · 브랜드 소개 보기</Link>
          </div>
          <div className="reveal">
            <DirectorProfile />
          </div>
        </div>
      </section>

      {/* ② 훅 — 이런 고민 */}
      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-end">
            <SectionTitle eyebrow="Sound Familiar?" title="혹시, 이런 고민 있으신가요?" />
            <p className="text-[15px] leading-[1.8] text-muted md:text-base">
              국제학교 · 해외 커리큘럼 학생의 학부모님이라면 한 번쯤 마주치는 순간들입니다. 아이가 부족해서가 아니라, 배우는
              방식이 다르기 때문에 생기는 일입니다.
            </p>
          </div>
          <div className="mt-12">
            <PainPoints />
          </div>
          <blockquote className="mt-14 border-l-2 border-gold pl-6 md:pl-8">
            <p className="font-serif text-[21px] leading-[1.55] font-bold text-navy md:text-[28px]">
              모두 &lsquo;아이에게 맞는 선생님 한 명&rsquo;으로 풀리기 시작하는 고민입니다.
            </p>
            <p className="mt-3 text-[15px] text-muted md:text-base">
              브룩라인 프렙은 그 한 명을 검증하고, 아이에게 맞추고, 매달 확인합니다.
            </p>
          </blockquote>
        </div>
      </section>

      {/* ③ 학년별 단계 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle
            eyebrow="Every Stage"
            title="킨더부터 AP까지, 학년에 맞춰 함께합니다"
            description="처음 수학을 만나는 킨더 · Grade 1부터 대학 진학을 앞둔 AP까지. 아이의 지금 단계에 맞는 선생님과 수업 방식을 찾아드립니다."
          />
          <div className="mt-12">
            <GradeBands />
          </div>
        </div>
      </section>

      {/* ④ 설명 — 국제학교 수학은 왜 다를까 */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle
              eyebrow="Why It's Different"
              title="국제학교 수학 · 과학은 왜 따로 준비해야 할까요?"
              description="같은 '수학'이라도 배우는 방식과 평가 방식이 다릅니다. 이 차이를 아는 선생님이 필요한 이유입니다."
            />
          </div>
          <WhyDifferent />
        </div>
      </section>

      {/* ⑤ 프로그램 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Programs"
              title="아이의 과정과 목표에 맞춘 4가지 트랙"
              description="미국 커리큘럼 K–12부터 AP · IB · IGCSE, 사고력 수학 레벨테스트까지 한 곳에서 상담하세요."
            />
            <Link href="/programs/" className="text-link shrink-0">
              전체 프로그램 보기
            </Link>
          </div>
          <div className="mt-12">
            <ProgramIndex programs={programs} />
          </div>
        </div>
      </section>

      {/* ⑥ Why Brookline */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle
              eyebrow="Why Brookline"
              title="소개에서 끝나지 않는 튜터링"
              description="좋은 선생님을 연결하는 것은 시작입니다. 수업이 잘 맞는지, 아이가 나아지고 있는지 매달 확인하는 것까지가 브룩라인 프렙의 일입니다."
            />
            <Link href="/about/" className="text-link mt-8">
              강사 검증 · 관리 방식 자세히 보기
            </Link>
          </div>
          <dl className="border-t-2 border-navy">
            {whyBrookline.map((w) => (
              <div key={w.title} className="reveal rule-b grid gap-1 py-6 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="font-bold text-navy">{w.title}</dt>
                <dd className="text-[15px] leading-relaxed text-ink">{w.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ⑦ 첫 상담 */}
      <section className="navy-panel section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <SectionTitle
              dark
              eyebrow="Your First Call"
              title="첫 통화는 15–20분이면 충분합니다"
              description="부담 없이 물어보셔도 됩니다. 상담만으로도 우리 아이에게 지금 무엇이 필요한지 정리됩니다."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallLink className="btn-on-dark" />
              <SmsLink className="btn-outline-on-dark" />
            </div>
          </div>
          <div>
            <p className="eyebrow-dark mb-2">상담에서 정리해 드리는 것</p>
            <FirstCall />
          </div>
        </div>
      </section>

      {/* ⑧ 진행 과정 */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="How It Works" title="상담부터 월간 리포트까지" />
          <div className="mt-12">
            <Timeline steps={homeSteps} />
          </div>
          <Link href="/process/" className="text-link mt-10">
            진행 과정 자세히 보기
          </Link>
        </div>
      </section>

      {/* ⑨ 수업료 + 지역 */}
      <section className="section bg-parchment">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionTitle eyebrow="Tuition" title="수업료" />
            <dl className="mt-8 border-t-2 border-navy">
              <div className="rule-b flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="text-ink">US 커리큘럼 · 확장 · 레벨테스트</dt>
                <dd className="font-display text-[24px] font-semibold text-navy tabular-nums">
                  {formatRange("us")}
                  <span className="ml-1 font-sans text-sm font-normal text-muted">/ 시간</span>
                </dd>
              </div>
              <div className="rule-b flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="text-ink">AP · IB · IGCSE</dt>
                <dd className="font-display text-[24px] font-semibold text-navy tabular-nums">
                  {formatRange("apibigcse")}
                  <span className="ml-1 font-sans text-sm font-normal text-muted">/ 시간</span>
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              과정 · 선생님 등급 · 수업 방식(지역)에 따라 정해지며, 정확한 금액은 상담 후 안내드립니다. 결제는 4회 단위
              선결제입니다.
            </p>
            <Link href="/pricing/" className="text-link mt-6">
              수업료 표 보기
            </Link>
          </div>

          <div>
            <SectionTitle eyebrow="Areas" title="수업 지역" />
            <dl className="mt-8 border-t-2 border-navy">
              <div className="rule-b grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                <dt className="font-bold text-navy">방문 수업</dt>
                <dd className="text-ink">
                  {site.areas.now.join(" · ")}
                  <span className="mt-0.5 block text-sm text-muted">{site.areas.nowDetail.join(" · ")}</span>
                </dd>
              </div>
              <div className="rule-b grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                <dt className="font-bold text-navy">확장 예정</dt>
                <dd className="text-ink">
                  {site.areas.next.join(" · ")}
                  <span className="mt-0.5 block text-sm text-muted">이후 {site.areas.later.slice(0, 5).join(" · ")} 등</span>
                </dd>
              </div>
              <div className="rule-b grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                <dt className="font-bold text-navy">화상 수업</dt>
                <dd className="text-ink">전국 · 해외 어디서나</dd>
              </div>
            </dl>
            <Link href="/areas/" className="text-link mt-6">
              지역 안내 보기
            </Link>
          </div>
        </div>
      </section>

      {/* ⑩ 학습 정보 (블로그) — 연결된 블로그가 있을 때만 */}
      {hasBlogs && (
        <section className="section">
          <div className="container-x">
            <SectionTitle
              eyebrow="Resources"
              title="학습 정보"
              description="과목별 학습 전략과 시험 정보를 네이버 블로그에서 확인하세요."
            />
            <div className="mt-12">
              <BlogCards />
            </div>
          </div>
        </section>
      )}

      {/* ⑪ 마지막 CTA */}
      <CtaBanner
        title="아이에게 맞는 선생님, 한 통의 전화로 시작하세요."
        description={`첫 상담 15–20분 · 전화 ${site.hours.call} · 문자 ${site.hours.sms} (${site.hours.smsNote})`}
      />
    </>
  );
}
