import { ArrowUpRight } from "lucide-react";
import { activeBlogs } from "@/config/site";

/** 네이버 블로그 목록 — URL이 비어 있는 블로그는 표시하지 않음 */
export default function BlogCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const blogs = activeBlogs();
  const H = headingLevel;
  if (blogs.length === 0) {
    return (
      <p className="border-t-2 border-navy pt-6 text-muted">
        학습 정보 블로그는 곧 연결됩니다. 궁금한 점은 전화 · 문자로 편하게 문의해 주세요.
      </p>
    );
  }
  return (
    <ul className="border-t-2 border-navy">
      {blogs.map((blog) => (
        <li key={blog.name} className="rule-b">
          <a
            href={blog.url}
            target="_blank"
            rel="noopener"
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 transition-colors hover:bg-parchment md:grid-cols-[1fr_1.3fr_auto] md:px-4"
          >
            <H className="text-[17px] font-bold text-navy">{blog.name}</H>
            <ArrowUpRight aria-hidden="true" className="size-5 text-navy md:order-last" />
            <p className="col-span-2 text-[15px] text-muted md:col-span-1">
              {blog.description}
              <span className="sr-only"> (네이버 블로그, 새 창)</span>
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
