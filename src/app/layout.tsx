import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
// 유니코드 범위로 잘게 나뉜 버전 — 실제 사용된 글자 묶음만 내려받습니다
import "@fontsource/noto-serif-kr/700.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileContactBar from "@/components/MobileContactBar";
import JsonLd from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import { site } from "@/config/site";

const description =
  "킨더 · Grade 1부터 국제학교 수학 · 물리 · 과학, AP · IB · IGCSE, 사고력 수학 레벨테스트까지. 미국 위스콘신 대학교 물리학과 출신 원장이 운영하며, 검증된 선생님이 방문 또는 화상으로 1:1 수업합니다. 강남 · 서초 · 송파 방문 수업 · 전국 화상 수업.";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.brand.ko} | 강남 국제학교 수학 · 과학 · AP · IB · IGCSE 1:1 과외`,
    template: `%s | ${site.brand.ko}`,
  },
  description,
  applicationName: site.brand.ko,
  keywords: [
    "국제학교 수학 과외",
    "국제학교 킨더 수학",
    "킨더 영어 수학 과외",
    "AP 미적분 과외",
    "IB 수학 과외",
    "IGCSE 과외",
    "대치동 AP 과외",
    "미국 수학 과외",
    "알지브라 과외",
    "소마 레벨테스트",
    "황소 레벨테스트 준비",
    "국제학교 과학 과외",
    "AP 물리 과외",
  ],
  icons: { icon: "/favicon.svg" },
  formatDetection: { telephone: false },
  ...(site.naverVerification
    ? { verification: { other: { "naver-site-verification": site.naverVerification } } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#0B1A33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/pretendard-subset.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/noto-serif-kr-700-subset.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* JS가 동작할 때만 스크롤 페이드인 적용 */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js-reveal')" }} />
      </head>
      <body className="has-mobile-bar">
        <JsonLd />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileContactBar />
        <RevealObserver />
      </body>
    </html>
  );
}
