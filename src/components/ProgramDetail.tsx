import Link from "next/link";
import { ArrowRight, Blocks, CheckCircle2, Hand, Info, MessageCircle, Star, CornerDownRight } from "lucide-react";
import FaqAccordion from "./FaqAccordion";
import { formatRange, site } from "@/config/site";
import { accentBar, programs, type Program } from "@/content/programs";
import PageHero from "./PageHero";
import SectionTitle from "./SectionTitle";
import PriceTable from "./PriceTable";
import CtaBanner from "./CtaBanner";
import ProgramCard from "./ProgramCard";
import { CallLink, SmsLink } from "./ContactLinks";

export default function ProgramDetail({ program }: { program: Program }) {
  const table = site.pricing.tables.find((t) => t.id === program.priceTableId)!;
  const others = programs.filter((p) => p.slug !== program.slug);

  return (
    <>
      <PageHero
        eyebrow={`${program.track} · ${program.name}`}
        title={program.nameKo}
        description={program.intro}
        crumbs={[
          { href: "/programs/", label: "프로그램" },
          { href: `/programs/${program.slug}/`, label: program.track },
        ]}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <CallLink className="btn-primary" />
          <SmsLink className="btn-secondary bg-white" />
        </div>
      </PageHero>

      {/* 대상 학생 */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionTitle eyebrow="Who It's For" title="이런 학생에게 맞습니다" />
          <ul className="grid gap-3">
            {program.audience.map((a) => (
              <li key={a} className="card flex items-start gap-3 p-5">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-dark" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 흔한 어려움 → 해결 */}
      <section className="navy-panel section">
        <div className="container-x">
          <SectionTitle dark eyebrow="Common Challenges" title="이런 어려움, 이렇게 풀어갑니다" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {program.challenges.map((c) => (
              <li key={c.problem} className="card-dark reveal flex flex-col p-7">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">Challenge</p>
                <h3 className="mt-3 font-serif text-lg leading-snug font-bold text-white">&ldquo;{c.problem}&rdquo;</h3>
                <p className="mt-6 flex gap-2 border-t border-white/10 pt-5 text-[15px] text-white/80">
                  <CornerDownRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-gold-light" />
                  {c.solution}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 킨더 · 저학년 */}
      {program.earlyYears && (
        <section className="section">
          <div className="container-x">
            <div className="rounded-3xl bg-butter p-7 md:p-12">
              <p className="eyebrow">Early Years · K–G2</p>
              <h2 className="mt-3 text-[24px] font-bold text-navy md:text-[30px]">{program.earlyYears.title}</h2>
              <span className="gold-rule mt-5" aria-hidden="true" />
              <p className="mt-5 max-w-2xl text-ink">{program.earlyYears.intro}</p>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {program.earlyYears.points.map((pt, i) => {
                  const Icon = [Blocks, Hand, MessageCircle, Star][i % 4];
                  return (
                    <li key={pt.title} className="reveal rounded-2xl bg-white p-6 shadow-[0_8px_24px_-18px_rgba(11,26,51,0.35)]">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-cream text-navy">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="mt-4 font-bold text-navy">{pt.title}</h3>
                      <p className="mt-2 text-[15px] text-muted">{pt.body}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 과정표 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Curriculum" title={program.courses.caption} />
          <div className="mt-10 overflow-x-auto rounded-2xl border border-gold/30 bg-white">
            <table className="data-table min-w-[560px]">
              <caption className="sr-only">
                {program.nameKo} {program.courses.caption}
              </caption>
              <thead>
                <tr>
                  {program.courses.columns.map((c) => (
                    <th key={c} scope="col">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {program.courses.rows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="font-semibold whitespace-nowrap text-navy">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 수업 방식 */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="How We Teach" title="수업 방식" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {program.methods.map((m, i) => (
              <li key={m.title} className="card reveal relative overflow-hidden p-6 pt-7">
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] ${accentBar[program.accent]}`} />
                <span aria-hidden="true" className="font-display text-3xl font-semibold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold text-navy">{m.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{m.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-ink">
            방문 수업 또는 화상 수업 중 선택하실 수 있으며, 화상 수업은 디지털 필기 화면과 녹화 복습(동의 시)을 활용합니다.
          </p>
        </div>
      </section>

      {/* 수업료 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle
            eyebrow="Tuition"
            title="수업료 범위"
            description={`시간당 ${formatRange(program.priceTableId)} · 선생님 등급과 수업 방식(지역)에 따라 정해지며, 정확한 금액은 상담 후 안내드립니다.`}
          />
          <div className="mt-10">
            <PriceTable table={table} />
          </div>
          <Link href="/pricing/" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-crimson">
            수업료 안내 전체 보기 <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      {/* 트랙 FAQ */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow="FAQ" title={`${program.track} 자주 묻는 질문`} />
          <FaqAccordion items={program.faqs} />
        </div>
      </section>

      {/* 다른 프로그램 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Other Programs" title="다른 프로그램" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <ProgramCard program={p} />
              </li>
            ))}
          </ul>
          {program.disclaimer && (
            <p className="mt-12 flex items-start gap-2 border-t border-gold/30 pt-6 text-xs text-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {program.disclaimer}
            </p>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
