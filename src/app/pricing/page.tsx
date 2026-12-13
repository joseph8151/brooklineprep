import { Info } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import PriceTable from "@/components/PriceTable";
import CtaBanner from "@/components/CtaBanner";

export const metadata = pageMeta({
  title: "수업료 안내",
  description:
    "브룩라인 프렙 1:1 수업료 안내. US 커리큘럼 · 레벨테스트 대비 시간당 85,000원부터, AP · IB · IGCSE 시간당 120,000원부터. 과정 · 선생님 등급 · 수업 방식에 따라 정해집니다.",
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Tuition"
        title="수업료 안내"
        description={`수업료는 과정 × 선생님 등급 × 수업 방식(지역)에 따라 정해지며, 정확한 금액은 상담 후 안내드립니다. 모든 금액은 ${site.pricing.unit} 기준입니다.`}
        crumbs={[{ href: "/pricing/", label: "수업료" }]}
      />

      <section className="section">
        <div className="container-x space-y-14">
          {site.pricing.tables.map((t) => (
            <PriceTable key={t.id} table={t} headingLevel="h2" />
          ))}
        </div>
      </section>

      <section className="section bg-parchment">
        <div className="container-x">
          <SectionTitle eyebrow="Good to Know" title="함께 확인해 주세요" />
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {site.pricing.notes.map((n) => (
              <li key={n} className="card flex items-start gap-3 p-5">
                <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold-dark" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-ink">
            수업료는 선생님 등급과 방식에 따라 정해져 있어 별도 할인은 어렵습니다. 대신 수업 방식이나 선생님 등급을
            조정해 예산에 맞춰 드릴 수 있습니다. 계좌 정보는 상담 후 문자로 안내드립니다.
          </p>
        </div>
      </section>

      <CtaBanner title="정확한 수업료는 상담 후 안내드립니다." />
    </>
  );
}
