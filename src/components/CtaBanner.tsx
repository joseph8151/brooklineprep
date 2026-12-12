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
      <div className="container-x py-20 text-center md:py-28">
        <p className="eyebrow-dark">Start with a Conversation</p>
        <h2 id="cta-title" className="mx-auto mt-4 max-w-2xl text-[26px] font-bold text-white md:text-[36px]">
          {title}
        </h2>
        <span className="gold-rule mx-auto mt-6" aria-hidden="true" />
        <p className="mt-6 text-sm text-white/80 md:text-base">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CallLink className="btn-on-dark w-full sm:w-auto" />
          <SmsLink className="btn-outline-on-dark w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
