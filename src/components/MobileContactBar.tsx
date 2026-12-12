import { CallLink, SmsLink } from "./ContactLinks";

/** 모바일 하단 고정 바: 전화하기 | 문자 보내기 */
export default function MobileContactBar() {
  return (
    <nav
      aria-label="빠른 상담 연결"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-gold/40 bg-navy pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <CallLink className="flex h-[68px] items-center justify-center gap-2 text-[16px] font-semibold text-white">
        전화하기
      </CallLink>
      <SmsLink className="flex h-[68px] items-center justify-center gap-2 border-l border-gold/40 bg-gold text-[16px] font-semibold text-navy">
        문자 보내기
      </SmsLink>
    </nav>
  );
}
