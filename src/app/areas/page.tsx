import { Globe2 } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import CtaBanner from "@/components/CtaBanner";
import { CallLink, SmsLink } from "@/components/ContactLinks";

export const metadata = pageMeta({
  title: "수업 지역 안내 · 강남 · 서초 · 송파 방문 과외 · 전국 화상",
  description:
    "강남 · 서초 · 송파(대치 · 도곡 · 개포 · 반포 · 잠실) 방문 수업, 서울 · 수도권 확장 예정, 전국 · 해외 화상 수업. 우리 동네도 되는지 문자로 문의하세요.",
  path: "/areas/",
});

function Chips({ items, variant }: { items: string[]; variant: "now" | "next" | "later" | "online" }) {
  const cls = {
    now: "border-navy bg-navy text-white",
    next: "border-gold bg-white text-navy",
    later: "border-gold/50 bg-white text-ink",
    online: "border-crimson/40 bg-white text-crimson",
  }[variant];
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i} className={`chip ${cls}`}>
          {i}
        </li>
      ))}
    </ul>
  );
}

/** 지역 확장 개념도 (지도 API 대신 동심원 일러스트) */
function AreaRings() {
  return (
    <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-[320px]" role="img" aria-labelledby="rings-title">
      <title id="rings-title">강남 · 서초 · 송파를 중심으로 서울 전역, 수도권, 전국 · 해외 화상으로 넓어지는 수업 지역 개념도</title>
      <circle cx="160" cy="160" r="150" fill="#FFFDF8" stroke="#8C1D2C" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="160" cy="160" r="112" fill="#F6EFDC" stroke="#C5A35A" strokeWidth="1" />
      <circle cx="160" cy="160" r="76" fill="#FFFFFF" stroke="#C5A35A" strokeWidth="1.4" />
      <circle cx="160" cy="160" r="42" fill="#0B1A33" />
      <text x="160" y="157" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">강남 · 서초</text>
      <text x="160" y="173" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">송파</text>
      <text x="160" y="105" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0B1A33">서울 전역</text>
      <text x="160" y="67" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0B1A33">수도권</text>
      <text x="160" y="29" textAnchor="middle" fontSize="11" fontWeight="600" fill="#8C1D2C">전국 · 해외 화상</text>
    </svg>
  );
}

export default function AreasPage() {
  const { now, nowDetail, next, later, online } = site.areas;
  return (
    <>
      <PageHero
        eyebrow="Service Areas"
        title="수업 지역 안내"
        description={`${now.join(" · ")}에서 시작해 서울 전역, 수도권으로 넓혀가고 있습니다. 방문이 어려운 지역은 화상 수업으로 바로 시작하실 수 있습니다.`}
        crumbs={[{ href: "/areas/", label: "수업 지역" }]}
      />

      <section className="section">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-6">
            <div className="card p-6 md:p-7">
              <p className="eyebrow">Now</p>
              <h2 className="mt-2 text-xl font-bold text-navy">지금 방문 수업</h2>
              <Chips items={now} variant="now" />
              <p className="mt-4 text-[15px] text-muted">주요 동네: {nowDetail.join(" · ")}</p>
            </div>
            <div className="card p-6 md:p-7">
              <p className="eyebrow">Coming Next</p>
              <h2 className="mt-2 text-xl font-bold text-navy">확장 예정 — 서울 전역</h2>
              <Chips items={[...next, "등"]} variant="next" />
            </div>
            <div className="card p-6 md:p-7">
              <p className="eyebrow">Later</p>
              <h2 className="mt-2 text-xl font-bold text-navy">확장 예정 — 수도권</h2>
              <Chips items={[...later, "등"]} variant="later" />
            </div>
            <div className="card p-6 md:p-7">
              <p className="eyebrow">Online</p>
              <h2 className="mt-2 flex items-center gap-2 text-xl font-bold text-navy">
                <Globe2 aria-hidden="true" className="size-5 text-crimson" />
                화상 수업
              </h2>
              <Chips items={online} variant="online" />
              <p className="mt-4 text-[15px] text-muted">
                디지털 필기 화면과 녹화 복습(동의 시)을 활용해 방문과 같은 밀도로 진행합니다.
              </p>
            </div>
          </div>
          <div className="lg:sticky lg:top-28">
            <AreaRings />
          </div>
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle
            eyebrow="Ask Us"
            title="우리 동네도 되나요?"
            description="목록에 없는 지역이라도 선생님 일정에 따라 방문이 가능할 수 있습니다. 동네 이름과 희망 요일 · 시간을 문자로 남겨 주시면 확인해 드립니다. 왕복 2시간 이상 원거리 방문은 출장비를 별도로 협의합니다."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <SmsLink className="btn-primary">문자로 지역 문의</SmsLink>
            <CallLink className="btn-secondary" />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
