import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, Globe2, MapPin, Navigation, RefreshCw } from "lucide-react";
import { activeBlogs, formatRange, site } from "@/config/site";
import { programs } from "@/content/programs";
import { homeSteps, whyBrookline } from "@/content/common";
import { pageMeta } from "@/lib/seo";
import SectionTitle from "@/components/SectionTitle";
import StatStrip from "@/components/StatStrip";
import ProgramCardDark from "@/components/ProgramCardDark";
import Timeline from "@/components/Timeline";
import BlogCards from "@/components/BlogCards";
import CtaBanner from "@/components/CtaBanner";
import JourneyIllustration from "@/components/JourneyIllustration";
import GradeBands from "@/components/GradeBands";
import Marquee from "@/components/Marquee";
import PainPoints from "@/components/PainPoints";
import WhyDifferent from "@/components/WhyDifferent";
import FirstCall from "@/components/FirstCall";
import { CallLink, SmsLink } from "@/components/ContactLinks";

export const metadata = pageMeta({
  title: `${site.brand.ko} | 강남 국제학교 수학 · 과학 · AP · IB · IGCSE 1:1 과외`,
  description:
    "킨더 · Grade 1부터 국제학교 수학 · 물리 · 과학, AP · IB · IGCSE, 소마 · 필즈 · 황소 사고력 수학 레벨테스트까지. 검증된 선생님이 방문 또는 화상으로 1:1 수업합니다. 강남 · 서초 · 송파 방문 · 전국 화상.",
  path: "/",
  absolute: true,
});

const stats = [
  { value: "3 Tracks", label: "US K–12 · AP/IB/IGCSE · 레벨테스트" },
  { value: "K–12", label: "킨더부터 Grade 12까지" },
  { value: "1 : 1", label: "방문 · 화상 맞춤 수업" },
  { value: "Monthly", label: "매달 학습 리포트" },
];

const heroProof = [
  { icon: BadgeCheck, text: "3단계 검증 선생님" },
  { icon: RefreshCw, text: "첫 2회 후 무료 교체" },
  { icon: FileText, text: "매달 학습 리포트" },
];

export default function HomePage() {
  const hasBlogs = activeBlogs().length > 0;

  return (
    <>
      {/* ① 히어로 */}
      <section className="navy-panel watermark-b">
        <div className="container-x grid items-center gap-12 pt-14 pb-16 md:pt-24 md:pb-24 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="eyebrow-dark flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-light/60" />
              Premium 1:1 Tutoring · Seoul
            </p>
            <h1 className="mt-6 font-display text-[54px] leading-[0.98] font-semibold tracking-[-0.01em] text-white sm:text-[72px] md:text-[92px]">
              From Grade 1
              <br />
              <span className="text-gold-grad italic">to AP.</span>
            </h1>
            <p className="mt-8 font-serif text-[20px] leading-snug font-bold text-white md:text-[24px]">
              킨더의 첫 수학부터 AP 시험장까지,
              <br />
              아이 곁에 맞는 선생님 한 명.
            </p>
            <p className="mt-5 max-w-xl text-[16px] text-white/80 md:text-[17px]">
              국제학교 수학 · 물리 · 과학, AP · IB · IGCSE, 사고력 수학 레벨테스트까지. 검증된 선생님이 방문 또는
              화상으로 1:1 수업하고, 전담 매니저가 끝까지 관리합니다.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallLink className="btn-on-dark" />
              <SmsLink className="btn-outline-on-dark" />
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/85">
              {heroProof.map((p) => (
                <li key={p.text} className="flex items-center gap-2">
                  <p.icon aria-hidden="true" className="size-4 text-gold-light" />
                  {p.text}
                </li>
              ))}
            </ul>
            {/* 모바일: 학년 경로 요약 */}
            <ol aria-label="수업 학년" className="mt-8 flex flex-wrap items-center gap-1.5 lg:hidden">
              {["K", "G1", "G5", "G8", "G12", "AP"].map((g, i, arr) => (
                <li key={g} className="flex items-center gap-1.5">
                  <span
                    className={`flex h-8 min-w-8 items-center justify-center rounded-full px-2 font-display text-[15px] font-semibold ${
                      i === 0 || i === arr.length - 1 ? "bg-gold text-navy" : "border border-gold/60 text-gold-light"
                    }`}
                  >
                    {g}
                  </span>
                  {i < arr.length - 1 && <span aria-hidden="true" className="h-px w-2.5 bg-gold/60" />}
                </li>
              ))}
            </ol>
          </div>

          {/* 아치 프레임 일러스트 */}
          <div className="relative mx-auto hidden w-full max-w-[420px] lg:block">
            <div className="arch absolute -inset-3 border border-gold/30" aria-hidden="true" />
            <div className="arch relative overflow-hidden border border-gold/60 bg-gradient-to-b from-navy-light/80 to-navy px-6 pt-12 pb-8">
              <JourneyIllustration className="w-full" />
              <p className="mt-2 text-center font-display text-lg text-gold-light italic">Kindergarten → AP</p>
            </div>
          </div>
        </div>
      </section>

      {/* 과목 마퀴 */}
      <Marquee />

      {/* ② 훅 — 이런 고민 */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            index="01"
            eyebrow="Sound Familiar?"
            title="혹시, 이런 고민 있으신가요?"
            description="국제학교 · 해외 커리큘럼 학생의 학부모님이라면 한 번쯤 마주치는 순간들입니다."
          />
          <div className="mt-12">
            <PainPoints />
          </div>
          <div className="mt-12 rounded-3xl bg-navy p-7 text-center md:p-10">
            <p className="font-serif text-[20px] leading-snug font-bold text-white md:text-[26px]">
              모두 <span className="text-gold-grad">&lsquo;아이에게 맞는 선생님 한 명&rsquo;</span>으로 시작되는 고민입니다.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] text-white/75 md:text-base">
              브룩라인 프렙은 그 한 명을 검증하고, 아이에게 맞추고, 매달 확인하며 끝까지 관리합니다.
            </p>
          </div>
        </div>
      </section>

      {/* ③ 핵심 숫자 */}
      <section aria-label="브룩라인 프렙 한눈에 보기">
        <div className="container-x pb-6">
          <StatStrip stats={stats} />
        </div>
      </section>

      {/* ④ 학년별 단계 */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            index="02"
            eyebrow="Every Stage"
            title="킨더부터 AP까지, 학년에 맞춰 함께합니다"
            description="처음 수학을 만나는 킨더 · Grade 1부터 대학 진학을 앞둔 AP까지. 아이의 지금 단계에 맞는 선생님과 수업 방식을 찾아드립니다."
          />
          <div className="mt-12">
            <GradeBands />
          </div>
        </div>
      </section>

      {/* ⑤ 설명 — 국제학교 수학은 왜 다를까 */}
      <section className="section bg-parchment">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle
              index="03"
              eyebrow="Why It's Different"
              title="국제학교 수학 · 과학은 왜 따로 준비해야 할까요?"
              description="같은 '수학'이라도 배우는 방식과 평가 방식이 다릅니다. 이 차이를 아는 선생님이 필요한 이유입니다."
            />
            <p aria-hidden="true" className="outline-word mt-10 hidden text-[120px] lg:block">
              Why?
            </p>
          </div>
          <WhyDifferent />
        </div>
      </section>

      {/* ⑥ 프로그램 (네이비) */}
      <section className="navy-panel section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              dark
              index="04"
              eyebrow="Programs"
              title="아이의 과정과 목표에 맞춘 4가지 트랙"
              description="미국 커리큘럼 K–12부터 AP · IB · IGCSE, 사고력 수학 레벨테스트까지 한 곳에서 상담하세요."
            />
            <Link
              href="/programs/"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-gold-light hover:text-white"
            >
              전체 프로그램 보기 <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <li key={p.slug} className="reveal">
                <ProgramCardDark program={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ⑦ Why Brookline — 에디토리얼 리스트 */}
      <section className="section">
        <div className="container-x">
          <SectionTitle
            index="05"
            eyebrow="Why Brookline"
            title="검증 · 매칭 · 관리까지, 끝까지 책임집니다"
            description="좋은 선생님을 '소개'하는 데서 끝나지 않습니다. 수업이 잘 되고 있는지 매달 확인하는 것까지가 브룩라인 프렙의 일입니다."
          />
          <ol className="mt-12 border-b border-gold/30">
            {whyBrookline.map((w, i) => (
              <li
                key={w.title}
                className="reveal grid gap-2 border-t border-gold/30 py-7 md:grid-cols-[120px_1fr_1.4fr] md:items-baseline md:gap-8"
              >
                <span aria-hidden="true" className="text-gold-grad font-display text-5xl leading-none font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-bold text-navy md:text-[22px]">{w.title}</h3>
                <p className="text-[15px] text-ink md:text-base">{w.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href="/about/" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-crimson">
              강사 검증 · 관리 시스템 자세히 보기 <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* ⑧ 첫 상담 + 진행 과정 */}
      <section className="navy-panel watermark-b section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <SectionTitle
              dark
              index="06"
              eyebrow="Your First Call"
              title="첫 통화 15–20분이면 충분합니다"
              description="부담 없이 물어보셔도 됩니다. 상담만 받아도 우리 아이에게 지금 무엇이 필요한지 정리됩니다."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallLink className="btn-on-dark" />
              <SmsLink className="btn-outline-on-dark" />
            </div>
          </div>
          <FirstCall />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionTitle index="07" eyebrow="How It Works" title="상담부터 월간 리포트까지" />
          <div className="mt-12">
            <Timeline steps={homeSteps} />
          </div>
          <p className="mt-10">
            <Link href="/process/" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-crimson">
              진행 과정 자세히 보기 <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* ⑨ 수업료 + 지역 */}
      <section className="section bg-parchment">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle index="08" eyebrow="Tuition" title="수업료 안내" />
            <dl className="mt-8 space-y-4">
              <div className="card flex flex-col gap-1 p-6 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-medium text-navy">US 커리큘럼 · 레벨테스트 대비</dt>
                <dd className="font-display text-2xl font-semibold text-navy tabular-nums">
                  {formatRange("us")}
                  <span className="ml-1 font-sans text-sm font-normal text-muted">/ 시간</span>
                </dd>
              </div>
              <div className="card flex flex-col gap-1 p-6 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-medium text-navy">AP · IB · IGCSE</dt>
                <dd className="font-display text-2xl font-semibold text-navy tabular-nums">
                  {formatRange("apibigcse")}
                  <span className="ml-1 font-sans text-sm font-normal text-muted">/ 시간</span>
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-ink">
              과정 · 선생님 등급 · 수업 방식(지역)에 따라 정해지며, 정확한 금액은 상담 후 안내드립니다. 결제는 4회 단위
              선결제입니다.
            </p>
            <Link href="/pricing/" className="btn-secondary mt-6">
              수업료 자세히 보기
            </Link>
          </div>

          <div>
            <SectionTitle index="09" eyebrow="Areas" title="수업 지역" />
            <ul className="mt-8 space-y-4">
              <li className="card flex gap-4 p-6">
                <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0 text-crimson" />
                <div>
                  <h3 className="font-bold text-navy">{site.areas.now.join(" · ")} 중심</h3>
                  <p className="mt-1 text-[15px] text-muted">지금 방문 수업 중 ({site.areas.nowDetail.join(" · ")})</p>
                </div>
              </li>
              <li className="card flex gap-4 p-6">
                <Navigation aria-hidden="true" className="mt-1 size-6 shrink-0 text-gold-dark" />
                <div>
                  <h3 className="font-bold text-navy">서울 · 수도권 확장 중</h3>
                  <p className="mt-1 text-[15px] text-muted">
                    {site.areas.next.join(" · ")} → {site.areas.later.slice(0, 4).join(" · ")} 등
                  </p>
                </div>
              </li>
              <li className="card flex gap-4 p-6">
                <Globe2 aria-hidden="true" className="mt-1 size-6 shrink-0 text-navy" />
                <div>
                  <h3 className="font-bold text-navy">전국 · 해외 화상 수업</h3>
                  <p className="mt-1 text-[15px] text-muted">방문이 어려운 지역은 화상 수업으로 바로 시작할 수 있습니다.</p>
                </div>
              </li>
            </ul>
            <Link href="/areas/" className="btn-secondary mt-6">
              수업 지역 자세히 보기
            </Link>
          </div>
        </div>
      </section>

      {/* ⑩ 학습 정보 (블로그) — 연결된 블로그가 있을 때만 */}
      {hasBlogs && (
        <section className="section">
          <div className="container-x">
            <SectionTitle
              index="10"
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
