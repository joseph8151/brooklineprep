import { site } from "@/config/site";
import { CallLink, SmsLink } from "./ContactLinks";

type Props = {
  title?: string;
  description?: string;
};

export default function CtaBanner({
  title = "아이에게 맞는 선생님, 한 통의 전화로 시작하세요.",
  description = `전화 ${site.hours.call} · 문자 ${site.hours.sms} (${site.hours.smsNote})`,
}: Props) {
  return (
    <section className="navy-panel watermark-b" aria-labelledby="cta-title">
      <div className="container-x grid gap-10 py-20 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow-dark">Start with a Conversation</p>
          <h2 id="cta-title" className="mt-4 max-w-xl text-[28px] leading-[1.4] font-bold text-white md:text-[38px]">
            {title}
          </h2>
          <span className="gold-rule mt-6" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-[32px] font-semibold tracking-wide text-white md:text-[40px]">{site.phone}</p>
          <p className="mt-2 text-sm text-white/70">{description}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CallLink className="btn-on-dark" />
            <SmsLink className="btn-outline-on-dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
