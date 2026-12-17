import Link from "next/link";
import { formatRange, site } from "@/config/site";
import { programs, type Program } from "@/content/programs";
import PageHero from "./PageHero";
import SectionTitle from "./SectionTitle";
import PriceTable from "./PriceTable";
import CtaBanner from "./CtaBanner";
import ProgramIndex from "./ProgramIndex";
import FaqAccordion from "./FaqAccordion";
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
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <CallLink className="btn-primary" />
          <SmsLink className="btn-secondary" />
        </div>
      </PageHero>

      {/* 대상 학생 */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle eyebrow="Who It's For" title="이런 학생에게 맞습니다" />
          <ul className="border-t-2 border-navy">
            {program.audience.map((a) => (
              <li key={a} className="rule-b flex gap-4 py-4 text-[16px] text-ink">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-gold" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 흔한 어려움 → 해결 */}
      <section className="navy-panel section">
        <div className="container-x">
          <SectionTitle dark eyebrow="Common Challenges" title="이런 어려움, 이렇게 풀어갑니다" />
          <dl className="mt-12">
            {program.challenges.map((c) => (
              <div key={c.problem} className="reveal rule-t-dark grid gap-3 py-7 md:grid-cols-[1fr_1.2fr] md:gap-12">
                <dt className="font-serif text-[19px] leading-snug font-bold text-white md:text-[21px]">
                  &ldquo;{c.problem}&rdquo;
                </dt>
                <dd className="text-[15px] leading-[1.8] text-white/75 md:text-base">{c.solution}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 킨더 · 저학년 */}
      {program.earlyYears && (
        <section className="section">
          <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionTitle
              eyebrow="Early Years · K–G2"
              title={program.earlyYears.title}
              description={program.earlyYears.intro}
            />
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {program.earlyYears.points.map((pt, i) => (
                <li key={pt.title} className="reveal rule-t py-6">
                  <h3 className="flex items-baseline gap-2.5 text-[17px] font-bold text-navy">
                    <span className="font-display text-[18px] font-semibold text-gold-dark">{i + 1}.</span>
                    {pt.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink">{pt.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 과정표 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Curriculum" title={program.courses.caption} />
          <div className="mt-10 overflow-x-auto rounded-[6px] border border-navy/12 bg-white">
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
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionTitle eyebrow="How We Teach" title="수업 방식" />
            <p className="mt-6 text-[15px] leading-[1.8] text-muted">
              방문 수업 또는 화상 수업 중 선택하실 수 있습니다. 화상 수업은 디지털 필기 화면과 녹화 복습(동의 시)을
              활용합니다.
            </p>
          </div>
          <dl className="border-t-2 border-navy">
            {program.methods.map((m) => (
              <div key={m.title} className="reveal rule-b grid gap-1 py-5 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="font-bold text-navy">{m.title}</dt>
                <dd className="text-[15px] leading-relaxed text-ink">{m.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 수업료 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle
            eyebrow="Tuition"
            title="수업료"
            description={`시간당 ${formatRange(program.priceTableId)}. 선생님 등급과 수업 방식(지역)에 따라 정해지며, 정확한 금액은 상담 후 안내드립니다.`}
          />
          <div className="mt-10">
            <PriceTable table={table} />
          </div>
          <Link href="/pricing/" className="text-link mt-6">
            수업료 안내 전체 보기
          </Link>
        </div>
      </section>

      {/* 트랙 FAQ */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle eyebrow="FAQ" title={`${program.track} 자주 묻는 질문`} />
          <FaqAccordion items={program.faqs} />
        </div>
      </section>

      {/* 다른 프로그램 */}
      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Other Programs" title="다른 프로그램" />
          <div className="mt-10">
            <ProgramIndex programs={others} />
          </div>
          {program.disclaimer && (
            <p className="mt-10 text-xs leading-relaxed text-muted">※ {program.disclaimer}</p>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
