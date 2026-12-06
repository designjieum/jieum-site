"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import CtaButton from "./ui/CtaButton";
import { cta, nav, site, ui } from "@/lib/content";
import { getLenis } from "@/lib/lenis";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 메뉴 열림: 스크롤 잠금 + Esc 닫기
  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      getLenis()?.stop();
      root.style.overflow = "hidden";
    } else {
      getLenis()?.start();
      root.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      data-scrolled={scrolled || open ? "" : undefined}
      className="group/header fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color] duration-500 ease-expo data-scrolled:glass data-scrolled:border-paper/8"
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <a
          href="/"
          aria-label={cta.homeLabel}
          className="flex items-center gap-2 rounded-[4px] transition-opacity duration-300 ease-expo hover:opacity-80"
        >
          {/* 로고 바탕(남색)이 화면 남색과 섞여 심볼만 보이게 한다 */}
          <img
            src={site.logo}
            alt=""
            width={40}
            height={40}
            className="size-10"
          />
          <span className="text-[17px] font-semibold leading-none tracking-[-0.02em] text-paper">
            {site.name}
          </span>
        </a>

        <nav aria-label={ui.navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative block py-2 text-[15px] font-medium leading-none text-paper/75 transition-colors duration-300 ease-expo hover:text-paper aria-[current=page]:text-paper after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-steel after:transition-transform after:duration-300 after:ease-expo hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <CtaButton size="sm" />
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? cta.menuClose : cta.menuOpen}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="group/menu -mr-2 grid size-11 place-items-center rounded-[6px] text-paper transition-colors duration-300 ease-expo hover:bg-paper/8 lg:hidden"
        >
          {/* 두 줄 → X. 아래 줄은 짧게 두었다가 마우스를 올리면 길어진다 */}
          <span aria-hidden="true" className="relative block h-3 w-6">
            <span
              className={`absolute right-0 top-0 h-[1.5px] w-6 rounded-full bg-paper transition-transform duration-300 ease-expo ${open ? "translate-y-[5.25px] rotate-45" : ""}`}
            />
            <span
              className={`absolute bottom-0 right-0 h-[1.5px] rounded-full bg-paper transition-[width,transform] duration-300 ease-expo ${
                open ? "w-6 -translate-y-[5.25px] -rotate-45" : "w-4 group-hover/menu:w-6"
              }`}
            />
          </span>

        </button>
      </div>

      {/* 모바일 · 태블릿 전체 화면 메뉴 */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-72px)] bg-ink transition-[opacity,visibility] duration-300 ease-expo lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label={ui.mobileNavLabel} className="container-x flex h-full flex-col pb-[calc(24px+env(safe-area-inset-bottom))] pt-6">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }}
                className={`border-b border-paper/8 transition-[opacity,transform] duration-500 ease-expo motion-reduce:transition-none ${
                  open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                }`}
              >
                <a
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-16 items-center text-xl font-semibold tracking-[-0.02em] text-paper/85 transition-colors duration-300 ease-expo hover:text-steel aria-[current=page]:text-steel"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <CtaButton className="w-full" />
            <p className="mt-4 text-center text-sm text-mist">
              {ui.phoneLabel}{" "}
              <a href={site.phoneHref} className="text-paper/80 underline-offset-4 hover:underline">
                {site.phone}
              </a>{" "}
              · {site.hours}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
