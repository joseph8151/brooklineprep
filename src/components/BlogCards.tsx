import { ArrowUpRight, BookOpen } from "lucide-react";
import { activeBlogs } from "@/config/site";

/** 네이버 블로그 카드 — URL이 비어 있는 블로그는 표시하지 않음 */
export default function BlogCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const blogs = activeBlogs();
  const H = headingLevel;
  if (blogs.length === 0) {
    return (
      <p className="card p-6 text-center text-muted">
        학습 정보 블로그는 곧 연결됩니다. 궁금한 점은 전화 · 문자로 편하게 문의해 주세요.
      </p>
    );
  }
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog, i) => (
        <li key={blog.name}>
          <a
            href={blog.url}
            target="_blank"
            rel="noopener"
            className="card group flex h-full flex-col p-6 transition-colors hover:border-gold"
          >
            <div className="flex items-center justify-between">
              <BookOpen aria-hidden="true" className="size-6 text-gold-dark" />
              <span aria-hidden="true" className="font-display text-sm tracking-widest text-muted">
                BLOG {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <H className="mt-5 text-lg font-bold text-navy">{blog.name}</H>
            <p className="mt-2 flex-1 text-[15px] text-muted">{blog.description}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy">
              네이버 블로그에서 보기
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only">(새 창)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
