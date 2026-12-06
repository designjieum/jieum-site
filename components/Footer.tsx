"use client";

import { ArrowUp } from "lucide-react";
import SmartLink from "./ui/SmartLink";
import { getLenis } from "@/lib/lenis";
import { footer, nav, site, ui } from "@/lib/content";

/** 열 제목: 작고 옅게, 모든 열이 같은 높이에서 시작한다 */
function ColTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="flex min-h-11 items-center text-sm font-medium leading-none text-paper/45">{children}</h2>;
}

/**
 * 푸터: 마지막 CTA 뒤의 조용한 마무리.
 * 장식 없이 글자 크기·색의 단계와 정렬선만으로 정리한다.
 */
export default function Footer() {
  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const link =
    "link-line inline-flex min-h-11 items-center text-base leading-none text-paper/80 hover:text-paper lg:min-h-9";

  return (
    <footer className="border-t border-paper/8 bg-ink pb-[calc(96px+env(safe-area-inset-bottom))] pt-16 text-paper md:pb-10 lg:pt-24">
      <div className="container-x">
        <div className="grid gap-12 xl:grid-cols-12 xl:gap-8">
          {/* 로고 + 한 줄 소개 */}
          <div className="xl:col-span-4">
            <a href="/" aria-label={site.name} className="inline-flex min-h-11 items-center gap-2 rounded-[4px]">
              <img src={site.logo} alt="" width={28} height={28} className="size-7" />
              <span className="text-base font-semibold leading-none tracking-[-0.02em]">{site.name}</span>
            </a>
            <p className="mt-4 whitespace-nowrap text-[clamp(0.875rem,0.55rem+1.4vw,1rem)] leading-[1.7] text-paper/60 min-[1025px]:max-w-[17em] min-[1025px]:whitespace-normal min-[1025px]:text-base min-[1025px]:text-pretty min-[1025px]:break-keep">{footer.tagline}</p>
          </div>

          {/* 메뉴 · 연락 · 사업자 정보: 세 열의 제목과 첫 줄이 같은 높이 */}
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-[auto_auto_auto] md:justify-between xl:col-span-8">
            <nav aria-label={ui.footerNavLabel}>
              <ColTitle>{footer.navTitle}</ColTitle>
              <ul className="mt-2 flex flex-wrap gap-x-6 md:block">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={link}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <ColTitle>{footer.contactTitle}</ColTitle>
              <ul className="mt-2">
                {footer.contacts.map((c) => (
                  <li key={c.label}>
                    <SmartLink href={c.href} aria-label={`${c.label} ${c.value}`} className={`${link} break-all`}>
                      {c.value}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <ColTitle>{footer.infoTitle}</ColTitle>
              <dl className="mt-2 grid grid-cols-[max-content_1fr] gap-x-4">
                {footer.info.map((item) => (
                  <div key={item.label} className="contents">
                    {/* 주소처럼 두 줄로 넘어가도 라벨은 첫 줄 높이 가운데에 맞춘다 (라벨 칸 높이 = 값 첫 줄 칸 높이) */}
                    <dt className="flex h-11 items-center self-start text-sm leading-none text-paper/45 lg:h-9">{item.label}</dt>
                    <dd className="min-w-0 py-3 text-base leading-[1.25] text-paper/80 tabular-nums break-keep lg:py-2">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* 마지막 줄 */}
        <div className="mt-16 flex items-center justify-between gap-4 border-t border-paper/8 pt-6 lg:mt-24">
          <p className="text-sm leading-none text-paper/45">{footer.copyright}</p>
          <button
            type="button"
            onClick={toTop}
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm leading-none text-paper/60 transition-colors duration-300 ease-expo hover:text-paper"
          >
            {footer.toTop}
            <ArrowUp aria-hidden="true" strokeWidth={1.5} className="size-3.5 transition-transform duration-300 ease-expo group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
