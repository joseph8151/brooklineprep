import Link from "next/link";

export const metadata = { title: "페이지를 찾을 수 없습니다", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-bold text-navy">페이지를 찾을 수 없습니다</h1>
        <span className="gold-rule mx-auto mt-5" aria-hidden="true" />
        <Link href="/" className="btn-primary mt-8">홈으로 가기</Link>
      </div>
    </section>
  );
}
