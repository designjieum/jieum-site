"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Code,
  ImageUp,
  LayoutTemplate,
  MessagesSquare,
  PenLine,
  PhoneCall,
  RefreshCcw,
  Search,
  Share2,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import SubHero from "../ui/SubHero";
import CtaButton from "../ui/CtaButton";
import ServiceDemo from "../sections/ServiceDemo";
import { getLenis } from "@/lib/lenis";
import { process, servicePage, solution } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ICONS: Record<string, LucideIcon> = {
  MessagesSquare,
  PenLine,
  LayoutTemplate,
  Code,
  Smartphone,
  PhoneCall,
  Search,
  Share2,
  ImageUp,
  RefreshCcw,
};
const num = (i: number) => String(i + 1).padStart(2, "0");

/* ── 1. 히어로: 서브페이지 공통 (SubHero) ── */
function ServiceHero() {
  return <SubHero id="service-title" eyebrow={servicePage.eyebrow} title={servicePage.title} sub={servicePage.sub} />;
}

/* ── 2. 찾습니다 · 씁니다 · 누르게 합니다: 예시 업체로 전후를 보여준다 (components/sections/ServiceDemo) ── */

/* ── 3. 포함 내역 10개: 목록 + 상세 (데스크톱 고정) ── */
function Includes() {
  const root = useRef<HTMLElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const items = solution.includes;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        st.current = ScrollTrigger.create({
          trigger: "[data-inc-pin]",
          start: "top top",
          end: () => `+=${window.innerHeight * 0.35 * items.length}`,
          pin: true,
          onUpdate: (self) => setActive(Math.min(items.length - 1, Math.floor(self.progress * items.length))),
        });
        return () => {
          st.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // 목록을 누르면 그 항목 위치까지 스크롤한다
  const go = (i: number) => {
    const t = st.current;
    if (!t) return setActive(i);
    const y = t.start + ((i + 0.5) / items.length) * (t.end - t.start);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 0.8 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const Icon = ICONS[servicePage.includesIcons[active]];

  return (
    <section ref={root} aria-labelledby="inc-title" className="bg-ink text-paper">
      <div data-inc-pin className="section-y lg:flex lg:h-svh lg:min-h-[720px] lg:items-center lg:py-0 lg:pt-[72px]">
        <div className="container-x w-full">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="inc-title" className="text-title font-bold">
              {solution.includesTitle}
            </h2>
            <p className="hidden text-sm leading-[1.6] text-mist lg:block">{servicePage.includesLead}</p>
          </div>

          {/* 데스크톱: 목록 + 상세 */}
          <div className="mt-12 hidden gap-16 lg:grid lg:grid-cols-[5fr_7fr]">
            <ol>
              {items.map((it, i) => (
                <li key={it.title}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={active === i ? "step" : undefined}
                    className={`flex w-full items-center gap-4 border-l-2 py-2 pl-4 text-left text-lg font-semibold leading-[1.5] transition-[color,border-color] duration-300 ease-expo ${
                      active === i ? "border-steel text-paper" : "border-transparent text-paper/40 hover:text-paper/75"
                    }`}
                  >
                    <span className="w-6 font-num text-sm leading-none text-steel tabular-nums">{num(i)}</span>
                    {it.title}
                  </button>
                </li>
              ))}
            </ol>
            <div aria-live="polite" className="flex min-h-[400px] flex-col justify-between rounded-[8px] bg-paper/[0.04] p-12">
              <div key={active} className="animate-[fade-in_0.4s_var(--ease-expo)]">
                <div className="flex items-start justify-between">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-12 text-steel" />
                  <span className="font-num text-sm leading-none text-paper/50 tabular-nums">
                    {num(active)} / {items.length}
                  </span>
                </div>
                <h3 className="mt-12 text-[2.441rem] font-bold leading-[1.25] tracking-[-0.03em]">{items[active].title}</h3>
                <p className="mt-4 max-w-[28em] text-xl leading-[1.6] text-paper/80 text-pretty">{items[active].text}</p>
              </div>
              <span aria-hidden="true" className="mt-12 block h-px bg-paper/12">
                <span
                  className="block h-full origin-left bg-steel transition-transform duration-500 ease-expo"
                  style={{ transform: `scaleX(${(active + 1) / items.length})` }}
                />
              </span>
            </div>
          </div>

          {/* 태블릿 이하: 아코디언 */}
          <ul className="mt-8 border-t border-paper/12 lg:hidden">
            {items.map((it, i) => {
              const isOpen = open === i;
              const I = ICONS[servicePage.includesIcons[i]];
              return (
                <li key={it.title} className="border-b border-paper/12">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`inc-panel-${i}`}
                      id={`inc-btn-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex min-h-14 w-full items-center gap-4 py-4 text-left text-lg font-semibold leading-[1.5]"
                    >
                      <I aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0 text-steel" />
                      <span className="flex-1">{it.title}</span>
                      <span aria-hidden="true" className="relative size-4 shrink-0">
                        <span className="absolute inset-x-0 top-1/2 h-[1.5px] bg-current" />
                        <span
                          className={`absolute inset-x-0 top-1/2 h-[1.5px] bg-current transition-transform duration-300 ease-expo ${isOpen ? "" : "rotate-90"}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`inc-panel-${i}`}
                    role="region"
                    aria-labelledby={`inc-btn-${i}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="pb-6 pl-9 text-base leading-[1.7] text-paper/75 text-pretty">{it.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 4. 진행 4단계 + CTA ②: 왼쪽 고정, 오른쪽 세로 타임라인 ── */
function Timeline() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-tl-fill]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-tl]", start: "top 70%", end: "bottom 60%", scrub: 0.4 } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="tl-title" className="section-y bg-paper text-ink">
      <div className="container-x grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="tl-title" className="text-title font-bold text-balance">
            {process.title}
          </h2>
          <p className="mt-4 max-w-[22em] text-base font-semibold leading-[1.7] text-steel-deep text-pretty md:text-lg md:leading-[1.6]">
            {process.note}
          </p>
          <CtaButton tone="light" watch className="mt-8 hidden lg:inline-flex" />
        </div>
        <div>
          <ol data-tl className="relative">
            <span aria-hidden="true" className="absolute bottom-6 left-[11px] top-[14px] w-px bg-ink/12">
              <span data-tl-fill className="absolute inset-0 origin-top bg-steel-deep" />
            </span>
            {process.steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[24px_1fr] gap-x-6 pb-12 last:pb-0">
                <span className="flex h-[35px] items-center">
                  <span className="grid size-6 place-items-center rounded-full border border-steel-deep bg-paper font-num text-[10px] font-semibold leading-none text-steel-deep tabular-nums">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-[1.4] tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2 max-w-[30em] text-base leading-[1.7] text-ink/75 text-pretty md:text-lg md:leading-[1.6]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaButton tone="light" watch className="mt-12 w-full md:w-auto lg:hidden" />
        </div>
      </div>
    </section>
  );
}

export default function ServicePage() {
  return (
    <>
      <ServiceHero />
      <ServiceDemo />
      <Includes />
      <Timeline />
    </>
  );
}
