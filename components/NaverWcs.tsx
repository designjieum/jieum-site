"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/lib/content";

/**
 * 네이버 검색광고 전환추적 (이전 홈페이지의 wcslog 설정을 그대로 옮김).
 * - 유입: 첫 방문 때 wcs.inflow() 1회, 페이지를 옮길 때마다 wcs_do()
 * - 전환 1 콘텐츠보기(view_content): 제작 사례 페이지(/work/…)에 들어올 때
 * - 전환 2 신청 완료(lead): 톡톡 · 전화 링크를 누를 때 (사이트 어디서든)
 * 실제 도메인(designjieum.com)에서만 동작한다. 미리보기 주소와 로컬 개발은 통계에 넣지 않는다.
 * 광고 차단 등으로 스크립트가 없으면 아무것도 하지 않는다 (버튼 동작에는 영향 없음).
 */
type Wcs = { inflow: () => void; trans: (c: { type: "lead" | "view_content" }) => void };
declare global {
  interface Window {
    wcs?: Wcs;
    wcs_add?: Record<string, string>;
    _nasa?: Record<string, unknown>;
    wcs_do?: () => void;
  }
}

const isLive = () => typeof window !== "undefined" && window.location.hostname === new URL(site.url).hostname;
const safe = (fn: () => void) => {
  try {
    fn();
  } catch {
    /* 추적 실패가 화면이나 상담 이동을 막지 않게 무시 */
  }
};

export default function NaverWcs() {
  const pathname = usePathname();
  const ready = useRef(false);

  const pageView = (path: string) => {
    if (!window.wcs || !window.wcs_do) return;
    safe(() => window.wcs_do!());
    if (path.startsWith("/work/")) safe(() => window.wcs!.trans({ type: "view_content" }));
  };

  /* 페이지 이동마다 (첫 화면은 스크립트 로드 후 onLoad에서 처리) */
  useEffect(() => {
    if (ready.current && isLive()) pageView(pathname);
  }, [pathname]);

  /* 톡톡 · 전화 링크 클릭 = 상담 신청 전환 */
  useEffect(() => {
    if (!isLive()) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("tel:") || href.startsWith(site.talkUrl)) safe(() => window.wcs?.trans({ type: "lead" }));
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  /* 뒤로/앞으로 가기로 캐시된 페이지가 다시 보일 때 사례 페이지 보기를 한 번 더 */
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted && isLive() && location.pathname.startsWith("/work/")) safe(() => window.wcs?.trans({ type: "view_content" }));
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  return (
    <Script
      src="https://wcs.naver.net/wcslog.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (!isLive() || !window.wcs) return;
        window.wcs_add = window.wcs_add || {};
        window.wcs_add["wa"] = site.naverWcsId;
        window._nasa = window._nasa || {};
        safe(() => window.wcs!.inflow());
        ready.current = true;
        pageView(location.pathname);
      }}
    />
  );
}
