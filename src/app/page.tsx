import Link from "next/link";
import { ArrowRight, Globe2, MapPin, Navigation } from "lucide-react";
import { activeBlogs, formatRange, site } from "@/config/site";
import { programs } from "@/content/programs";
import { homeSteps } from "@/content/common";
import { pageMeta } from "@/lib/seo";
import SectionTitle from "@/components/SectionTitle";
import StatStrip from "@/components/StatStrip";
import ProgramCard from "@/components/ProgramCard";
import WhyGrid from "@/components/WhyGrid";
import Timeline from "@/components/Timeline";
import BlogCards from "@/components/BlogCards";
import CtaBanner from "@/components/CtaBanner";
import JourneyIllustration from "@/components/JourneyIllustration";
import GradeBands from "@/components/GradeBands";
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
  { value: "Monthly Report", label: "매달 학습 리포트" },
];

export default function HomePage() {
  const hasBlogs = activeBlogs().length > 0;

  return (
    <>
      {/* ① 히어로 */}
      <section className="navy-panel watermark-b">
        <div className="container-x grid items-center gap-10 py-14 md:py-28 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow-dark">Premium 1:1 Tutoring · Gangnam</p>
            <h1 className="mt-5 font-display text-[46px] leading-[1.05] font-semibold text-white sm:text-[60px] md:text-[76px]">
              From Grade 1<br />
              <span className="text-gold-light italic">to AP.</span>
            </h1>
            <span className="gold-rule mt-7" aria-hidden="true" />
            <p className="mt-7 max-w-xl text-[16px] text-white/85 md:text-[18px]">
              킨더 · Grade 1의 첫 수학부터 국제학교 수학 · 물리 · 과학, AP · IB · IGCSE, 사고력 수학 레벨테스트까지.
              <br className="hidden md:block" /> 검증된 선생님이 방문 또는 화상으로 1:1 수업합니다.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallLink className="btn-on-dark" />
              <SmsLink className="btn-outline-on-dark" />
            </div>
            <p className="mt-6 text-sm text-white/75">강남 · 서초 · 송파 방문 수업 · 전국 화상 수업</p>
            {/* 모바일: 학년 경로 요약 */}
            <ol aria-label="수업 학년" className="mt-7 flex flex-wrap items-center gap-1.5 lg:hidden">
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
          <JourneyIllustration className="mx-auto hidden w-full max-w-[440px] lg:block" />
        </div>
      </section>

      {/* ② 핵심 숫자 */}
      <section aria-label="브룩라인 프렙 한눈에 보기" className="bg-ivory">
        <div className="container-x py-10 md:py-14">
          <StatStrip stats={stats} />
        </div>
      </section>

      {/* ②-1 학년별 단계 — 킨더부터 AP까지 */}
      <section className="section pt-6 md:pt-10">
        <div className="container-x">
          <SectionTitle
            eyebrow="Every Stage"
            title={<>킨더부터 AP까지, 학년에 맞춰 함께합니다</>}
            description="처음 수학을 만나는 킨더 · Grade 1부터 대학 진학을 앞둔 AP까지. 아이의 지금 단계에 맞는 선생님과 수업 방식을 찾아드립니다."
          />
          <div className="mt-12">
            <GradeBands />
          </div>
        </div>
      </section>

      {/* ③ 프로그램 */}
      <section className="section pt-6 md:pt-10">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Programs"
              title="아이의 과정과 목표에 맞춘 4가지 트랙"
              description="미국 커리큘럼 K–12부터 AP · IB · IGCSE, 사고력 수학 레벨테스트까지 한 곳에서 상담하세요."
            />
            <Link href="/programs/" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-navy hover:text-crimson">
              전체 프로그램 보기 <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <li key={p.slug} className="reveal">
                <ProgramCard program={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ④ Why Brookline */}
      <section className="section bg-cream/60">
        <div className="container-x">
          <SectionTitle eyebrow="Why Brookline" title="검증 · 매칭 · 관리까지, 끝까지 책임집니다" align="center" />
          <div className="mt-12">
            <WhyGrid />
          </div>
          <p className="mt-10 text-center">
            <Link href="/about/" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-crimson">
              강사 검증 · 관리 시스템 자세히 보기 <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* ⑤ 수업 진행 과정 */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="How It Works" title="상담부터 월간 리포트까지" />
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

      {/* ⑥ 수업료 미리보기 + ⑦ 수업 지역 */}
      <section className="section bg-cream/60">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Tuition" title="수업료 안내" />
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
              과정 · 선생님 등급 · 수업 방식(지역)에 따라 정해지며, 정확한 금액은 상담 후 안내드립니다.
            </p>
            <Link href="/pricing/" className="btn-secondary mt-6">
              수업료 자세히 보기
            </Link>
          </div>

          <div>
            <SectionTitle eyebrow="Areas" title="수업 지역" />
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

      {/* ⑧ 학습 정보 (블로그) — 연결된 블로그가 있을 때만 */}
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

      {/* ⑨ 마지막 CTA */}
      <CtaBanner />
    </>
  );
}
