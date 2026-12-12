import Link from "next/link";
import Logo from "./Logo";
import { activeBlogs, hasBusinessInfo, site } from "@/config/site";
import { telHref } from "@/lib/contact";
import { mainNav } from "@/content/nav";

export default function Footer() {
  const blogs = activeBlogs();
  const b = site.business;
  const bizItems = [
    b.name && `상호 ${b.name}`,
    b.ceo && `대표 ${b.ceo}`,
    b.regNo && `사업자등록번호 ${b.regNo}`,
    b.address && `주소 ${b.address}`,
  ].filter(Boolean);

  return (
    <footer className="navy-panel watermark-b">
      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-6 font-display text-2xl text-gold-light italic">{site.brand.slogan}</p>
            <p className="mt-3 max-w-sm text-sm text-white/75">
              국제학교 · 해외 커리큘럼 학생을 위한 프리미엄 1:1 튜터링. 방문 · 화상 수업.
            </p>
          </div>

          <div>
            <h2 className="eyebrow-dark">Contact</h2>
            <a href={telHref()} className="mt-4 block font-display text-3xl font-semibold text-white">
              {site.phone}
            </a>
            <dl className="mt-4 space-y-1 text-sm text-white/80">
              <div className="flex gap-2">
                <dt className="text-gold-light">전화</dt>
                <dd>{site.hours.call}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-gold-light">문자</dt>
                <dd>
                  {site.hours.sms} ({site.hours.smsNote})
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-white/70">문의는 전화 · 문자로만 받습니다.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-1">
            <div>
              <h2 className="eyebrow-dark">Menu</h2>
              <ul className="mt-4 grid grid-cols-1 gap-1.5 text-sm text-white/80 sm:grid-cols-2">
                {mainNav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="hover:text-gold-light">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {blogs.length > 0 && (
              <div>
                <h2 className="eyebrow-dark">Blog</h2>
                <ul className="mt-4 space-y-1.5 text-sm text-white/80">
                  {blogs.map((blog) => (
                    <li key={blog.name}>
                      <a href={blog.url} target="_blank" rel="noopener" className="hover:text-gold-light">
                        {blog.name}
                        <span className="sr-only"> (새 창)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-gold/30 pt-6 text-xs text-white/65">
          {hasBusinessInfo() && <p className="mb-2 leading-relaxed">{bizItems.join(" · ")}</p>}
          <p>
            © {new Date().getFullYear()} {site.brand.en} ({site.brand.ko}). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
