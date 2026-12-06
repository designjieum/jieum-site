"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import CtaButton from "./ui/CtaButton";
import SmartLink from "./ui/SmartLink";
import { cta, site, ui } from "@/lib/content";

/**
 * 모바일 하단 고정 CTA 바 (버튼 2개: 전화 상담 + 견적 확인하기).
 * 주 버튼(톡톡 견적)이 넓은 칸, 전화는 왼쪽 좁은 칸의 보조 버튼.
 * 페이지 안의 CTA 버튼([data-cta-watch])이 화면에 보이는 동안에는 숨겨 겹치지 않게 한다.
 */
export default function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-cta-watch]"));
    const visible = new Set<Element>();

    const update = () => setShow(visible.size === 0 && window.scrollY > 160);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      update();
    });
    targets.forEach((t) => io.observe(t));
    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      data-show={show ? "" : undefined}
      aria-hidden={!show}
      inert={!show}
      className="glass fixed inset-x-0 bottom-0 z-40 translate-y-full border-t border-paper/10 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 transition-transform duration-500 ease-expo data-show:translate-y-0 md:hidden"
    >
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <SmartLink
          href={site.phoneHref}
          aria-label={`${ui.phoneLabel} ${site.phone}`}
          className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-[6px] border border-paper/25 px-4 text-base font-semibold leading-none tracking-[-0.01em] text-paper transition-[background-color,border-color,transform] duration-300 ease-expo hover:border-paper/60 hover:bg-paper/8 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-steel"
        >
          <Phone aria-hidden="true" strokeWidth={1.75} className="size-[18px] shrink-0" />
          <span className="leading-none">{ui.phoneLabel}</span>
        </SmartLink>
        <CtaButton label={cta.barLabel} className="w-full min-w-0 px-4" />
      </div>
    </div>
  );
}
