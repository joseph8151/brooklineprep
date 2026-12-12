import { site } from "@/config/site";

/** "010-1234-5678" → "01012345678" */
export function phoneDigits(phone: string = site.phone) {
  return phone.replace(/[^\d+]/g, "");
}

/** 전화 링크: tel:01012345678 */
export function telHref(phone: string = site.phone) {
  return `tel:${phoneDigits(phone)}`;
}

export type SmsPlatform = "ios" | "android";

/**
 * 문자 링크 (본문 템플릿 포함)
 * - Android 및 표준(RFC 5724): sms:01012345678?body=...
 * - iOS: sms:01012345678&body=...  (구형 iOS는 ? 구분자를 인식하지 못함)
 * 정적 사이트이므로 기본값은 Android/표준 형식으로 렌더링하고,
 * 브라우저에서 iOS로 확인되면 SmsLink 컴포넌트가 iOS 형식으로 바꿉니다.
 */
export function smsHref(
  platform: SmsPlatform = "android",
  body: string = site.smsTemplate,
  phone: string = site.phone,
) {
  const sep = platform === "ios" ? "&" : "?";
  return `sms:${phoneDigits(phone)}${sep}body=${encodeURIComponent(body)}`;
}

export function detectSmsPlatform(userAgent: string, maxTouchPoints = 0): SmsPlatform {
  const isIOS =
    /iPad|iPhone|iPod/.test(userAgent) ||
    // iPadOS 13+는 데스크톱 Safari UA를 사용
    (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
  return isIOS ? "ios" : "android";
}
