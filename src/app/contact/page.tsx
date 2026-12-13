import { CheckSquare, Clock } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import PhoneCopy from "@/components/PhoneCopy";
import Timeline from "@/components/Timeline";
import { CallLink, SmsLink } from "@/components/ContactLinks";

export const metadata = pageMeta({
  title: "상담 문의 · 전화 · 문자",
  description: `브룩라인 프렙 상담은 전화 · 문자로 받습니다. 전화 ${site.hours.call}, 문자 ${site.hours.sms}. 학년 · 학교 · 과목 · 방문/화상 · 희망 시간을 알려주세요.`,
  path: "/contact/",
});

const checklist = ["학생 학년", "학교 (또는 커리큘럼)", "원하는 과목", "방문 또는 화상", "방문이라면 지역", "희망 요일 · 시간"];

const flow = [
  { title: "전화 · 문자 상담", body: "학년 · 학교 · 과목 · 목표 · 일정을 알려주세요." },
  { title: "24시간 내 선생님 제안", body: "맞는 선생님 1–2명과 수업료를 문자로 안내드립니다." },
  { title: "첫 수업 시작", body: "일정 확정 후 첫 수업, 2회차 후 만족도를 확인합니다." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="상담 문의"
        description="문의는 대표 번호 하나로 전화 · 문자만 받습니다. 편하신 방법으로 연락 주세요."
        crumbs={[{ href: "/contact/", label: "상담 문의" }]}
      />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">Call or Text</p>
            <h2 className="mt-3 text-[26px] font-bold text-navy md:text-[32px]">대표 번호</h2>
            <span className="gold-rule mt-5" aria-hidden="true" />
            <div className="mt-8">
              <PhoneCopy />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallLink className="btn-primary">전화하기</CallLink>
              <SmsLink className="btn-secondary">문자 보내기</SmsLink>
            </div>
            <p className="mt-4 text-sm text-muted">
              문자 보내기를 누르면 상담에 필요한 항목이 미리 입력된 문자 창이 열립니다.
            </p>
          </div>

          <div className="card bg-cream p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
              <Clock aria-hidden="true" className="size-5 text-gold-dark" />
              상담 시간
            </h2>
            <dl className="mt-5 space-y-3">
              <div className="flex justify-between gap-4 border-b border-gold/30 pb-3">
                <dt className="font-semibold text-navy">전화</dt>
                <dd className="tabular-nums">{site.hours.call}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-semibold text-navy">문자</dt>
                <dd className="text-right">
                  {site.hours.sms}
                  <br />
                  <span className="text-sm text-ink">({site.hours.smsNote})</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Helpful Details" title="문자로 남겨주시면 좋은 정보" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {checklist.map((c) => (
                <li key={c} className="card flex items-center gap-3 p-4">
                  <CheckSquare aria-hidden="true" className="size-5 shrink-0 text-gold-dark" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionTitle eyebrow="SMS Template" title="문자 기본 양식" />
            <pre className="card mt-8 p-5 font-sans text-[15px] leading-relaxed whitespace-pre-wrap text-ink">
              {site.smsTemplate}
            </pre>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="What Happens Next" title="상담 후 이렇게 진행됩니다" />
          <div className="mt-12">
            <Timeline steps={flow} />
          </div>
          <p className="mt-10 text-sm text-ink">
            결제는 4회 단위 선결제 · 계좌이체로 받으며, 계좌 정보는 상담 후 문자로 안내드립니다.
          </p>
        </div>
      </section>
    </>
  );
}
