"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Image as ImageIcon, Phone } from "lucide-react";
import { problems, story } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** 분석 표시 위치 — 옛 화면의 흔한 말 배너 · 빈 사진칸 · 맨 아래 번호 */
const MARKS = [
  { top: "8%", height: "22%" },
  { top: "33%", height: "18%" },
  { top: "91%", height: "9%" },
];

/** 2번 섹션의 옛 화면을 그대로 이어 받아, 고쳐지는 과정을 보여주는 휴대폰 */
function StoryPhone() {
  const m = problems.mock;
  const p = story.phone;
  return (
    <div
      role="img"
      aria-label={p.label}
      className="relative mx-auto aspect-[9/19.5] w-[240px] md:w-[280px] lg:h-[min(74svh,640px)] lg:w-auto"
    >
      <div className="absolute inset-0 rounded-[34px] bg-paper/10 p-[7px]">
        <div className="relative h-full overflow-hidden rounded-[28px] bg-paper">
          {/* ── 옛 화면 ── */}
          <div data-old className="absolute inset-0 origin-center">
            <div className="absolute inset-x-[7%] top-[2.5%] flex h-[3.5%] items-center justify-between">
              <span className="text-[11px] font-semibold leading-none text-ink/60">{m.shop}</span>
              <span className="h-[7px] w-3 border-y border-ink/40" />
            </div>
            <div className="absolute inset-x-[7%] top-[8%] flex h-[22%] flex-col items-center justify-center gap-2 rounded-[6px] bg-ink/10 text-center">
              <span className="text-[13px] font-bold leading-none text-ink/55">{m.slogan}</span>
              <span className="text-[10px] leading-none text-ink/45">{m.sloganSub}</span>
            </div>
            <div className="absolute inset-x-[7%] top-[33%] grid h-[18%] grid-cols-2 gap-[6%]">
              {[0, 1].map((i) => (
                <div key={i} className="grid place-items-center rounded-[6px] border border-dashed border-ink/20">
                  <span className="text-[9px] leading-none text-ink/40">{m.emptyImage}</span>
                </div>
              ))}
            </div>
            <div className="absolute inset-x-[7%] top-[56%] space-y-[8px]">
              {[92, 80, 88, 70, 84, 60, 76, 66].map((w, i) => (
                <span key={i} className="block h-[3px] rounded-full bg-ink/12" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-[9%] items-center justify-center bg-ink/8">
              <span className="text-[10px] leading-none text-ink/45 tabular-nums">{m.phone}</span>
            </div>
          </div>

          {/* ── 이유 찾기: 훑는 선 + 문제 표시 ── */}
          <div data-scan className="pointer-events-none absolute inset-0 opacity-0">
            <span className="absolute inset-x-0 top-0 h-[2px] bg-steel-deep" />
          </div>
          {MARKS.map((mk, i) => (
            <div
              key={i}
              data-mark
              style={{ top: mk.top, height: mk.height }}
              className="pointer-events-none absolute inset-x-[4%] rounded-[8px] border border-dashed border-steel-deep opacity-0"
            >
              <span className="absolute -top-[9px] left-2 rounded-[3px] bg-steel-deep px-1.5 py-[3px] text-[9px] font-semibold leading-none text-paper">
                {story.phone.found[i]}
              </span>
            </div>
          ))}

          {/* ── 새 화면 ── */}
          <div data-new className="absolute inset-0 bg-ink text-paper">
            <div className="absolute inset-x-[7%] top-[2.5%] flex h-[3.5%] items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold leading-none">
                <span className="size-1.5 rounded-full bg-steel" />
                {p.shop}
              </span>
              <span className="h-[7px] w-3 border-y border-paper/60" />
            </div>
            {/* 사진 + 한 줄 */}
            <div className="absolute inset-x-[7%] top-[8%] h-[30%] overflow-hidden rounded-[8px] bg-steel-deep/40">
              <ImageIcon aria-hidden="true" strokeWidth={1.5} className="absolute right-3 top-3 size-4 text-paper/40" />
              <div className="absolute inset-x-3 bottom-3 space-y-[6px]">
                <span className="block h-[7px] w-[84%] rounded-full bg-paper" />
                <span className="block h-[7px] w-[58%] rounded-full bg-paper" />
              </div>
            </div>
            {/* 가격 · 위치 · 영업시간 */}
            <div className="absolute inset-x-[7%] top-[41%] grid grid-cols-3 gap-[4%]">
              {p.chips.map((c) => (
                <div key={c} className="rounded-[6px] border border-paper/15 px-1 py-2.5 text-center">
                  <span className="text-[9px] font-semibold leading-none text-paper/85">{c}</span>
                  <span className="mx-auto mt-1.5 block h-[3px] w-[60%] rounded-full bg-paper/25" />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-[7%] top-[55%] space-y-[8px]">
              {[88, 72, 80].map((w, i) => (
                <span key={i} className="block h-[3px] rounded-full bg-paper/20" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="absolute inset-x-[7%] top-[64%] grid h-[12%] grid-cols-2 gap-[6%]">
              <span className="rounded-[6px] bg-paper/10" />
              <span className="rounded-[6px] bg-paper/10" />
            </div>
            {/* 엄지가 닿는 자리의 전화 버튼 */}
            <div className="absolute inset-x-[7%] bottom-[3%] h-[7%]">
              <span data-ring className="call-ring absolute inset-0 rounded-[8px] border border-steel opacity-0" />
              <span className="relative flex h-full items-center justify-center gap-1.5 rounded-[8px] bg-steel text-[11px] font-bold leading-none text-ink">
                <Phone aria-hidden="true" strokeWidth={2.25} className="size-3" />
                {p.call}
              </span>
            </div>
          </div>

          {/* ── 전화 알림 ── */}
          <div
            data-toast
            className="absolute inset-x-[5%] top-[2%] flex items-center gap-2.5 rounded-[12px] bg-paper p-2.5 text-ink shadow-[0_12px_24px_-12px_var(--color-ink)]"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-steel-deep text-paper">
              <Phone data-toast-icon aria-hidden="true" strokeWidth={2} className="size-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-bold leading-[1.3]">{p.toastTitle}</span>
              <span className="block truncate text-[10px] leading-[1.4] text-ink/60">{p.toastSub}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const rows = gsap.utils.toArray<HTMLElement>("[data-step-row]");
      const setStep = (s: number) => {
        if (el.dataset.step === String(s)) return;
        el.dataset.step = String(s);
        rows.forEach((r, i) => r.toggleAttribute("data-on", i === s));
      };

      /** 옛 화면 → 이유 찾기 → 새 화면 → 전화 알림. 전체 길이 3.2 */
      const build = () => {
        gsap.set("[data-new]", { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set("[data-toast]", { yPercent: -140, opacity: 0 });
        gsap.set("[data-mark]", { opacity: 0, scale: 1.06 });
        gsap.set("[data-ring]", { autoAlpha: 0 });
        setStep(0);

        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          onUpdate() {
            const t = this.time();
            setStep(t < 0.85 ? 0 : t < 2 ? 1 : 2);
          },
        });
        tl.to("[data-fill]", { scaleY: 1, ease: "none", duration: 3.2 }, 0)
          .to("[data-old]", { filter: "grayscale(1)", duration: 0.6 }, 0.2)
          .fromTo("[data-scan]", { opacity: 0, yPercent: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, 0.85)
          .to("[data-scan]", { yPercent: 100, duration: 1, ease: "none" }, 0.9)
          .to("[data-mark]", { opacity: 1, scale: 1, duration: 0.25, stagger: 0.32 }, 1.05)
          .to("[data-scan]", { opacity: 0, duration: 0.1, ease: "none" }, 1.9)
          .to("[data-old]", { scale: 0.94, opacity: 0.3, duration: 0.6, ease: "power3.inOut" }, 2)
          .to("[data-mark]", { opacity: 0, duration: 0.2 }, 2)
          .to("[data-new]", { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power3.inOut" }, 2)
          .to("[data-toast]", { yPercent: 0, opacity: 1, duration: 0.35 }, 2.65)
          .fromTo(
            "[data-toast-icon]",
            { rotate: 0 },
            { keyframes: { rotate: [0, -16, 14, -10, 6, 0] }, duration: 0.4, ease: "none" },
            2.75,
          )
          .to("[data-ring]", { autoAlpha: 1, duration: 0.1 }, 2.7);
        return tl;
      };

      const mm = gsap.matchMedia();

      // 데스크톱: 섹션을 고정하고 스크롤 양에 맞춰 장면이 넘어간다
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = build();
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.6,
          animation: tl,
        });
      });

      // 태블릿 · 모바일: 고정하지 않고, 휴대폰이 보이면 장면을 한 번 재생한다
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = build().pause();
        tl.timeScale(1.1);
        ScrollTrigger.create({ trigger: "[data-story-phone]", start: "top 70%", once: true, onEnter: () => tl.play() });
      });

      // 모션 줄이기: 마지막 장면을 바로 보여준다
      mm.add("(prefers-reduced-motion: reduce)", () => {
        setStep(2);
        gsap.set("[data-old], [data-mark], [data-scan], [data-ring]", { opacity: 0 });
        gsap.set("[data-fill]", { scaleY: 1 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="story-title"
      data-step="2"
      className="group/story relative overflow-hidden bg-ink py-[72px] text-paper lg:flex lg:h-svh lg:min-h-[680px] lg:items-center lg:py-0"
    >
      {/* 모바일: 제목 → 휴대폰 → 단계 / 데스크톱: 왼쪽 제목·단계, 오른쪽 휴대폰 */}
      <div className="container-x grid gap-12 md:gap-16 lg:grid-cols-[6fr_5fr] lg:grid-rows-[auto_1fr] lg:content-center lg:gap-x-16 lg:gap-y-0 lg:pt-[72px]">
          <h2 id="story-title" className="text-title font-bold text-balance">
            {story.title.map((line, i) => (
              <span key={line} className={i === 0 ? "block text-paper/60" : "block"}>
                {line}
              </span>
            ))}
          </h2>

          {/* 단계: 지금 장면의 단계만 밝게. 왼쪽 세로선이 스크롤만큼 차오른다 */}
          <div className="relative lg:col-start-1 lg:row-start-2 lg:mt-16 lg:self-start lg:pl-8">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-px bg-paper/12 lg:block">
              <span data-fill className="absolute inset-0 origin-top scale-y-0 bg-steel" />
            </span>
            <ol className="space-y-8 lg:space-y-10">
              {story.rows.map((row, i) => (
                <li
                  key={row.label}
                  data-step-row
                  data-on={i === 2 ? "" : undefined}
                  className="group/row transition-opacity duration-500 ease-expo max-lg:opacity-100! lg:opacity-30 lg:data-on:opacity-100"
                >
                  <h3 className="flex items-center gap-4 text-xl font-bold leading-[1.4] tracking-[-0.02em] md:text-2xl md:leading-[1.3]">
                    <span className="w-5 font-num text-sm font-semibold leading-none text-steel tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {row.label}
                  </h3>
                  <p className="mt-2 max-w-[28em] pl-9 text-base leading-[1.7] text-paper/75 text-pretty md:text-lg md:leading-[1.6]">
                    {row.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

        <div data-story-phone className="relative max-lg:row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          {/* 지금 단계 번호를 휴대폰 뒤에 크게 (데스크톱) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 lg:block">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-num text-[clamp(16rem,26vw,26rem)] font-semibold leading-none tracking-[-0.06em] text-paper/[0.05] tabular-nums opacity-0 transition-opacity duration-700 ease-expo ${["group-data-[step=0]/story:opacity-100", "group-data-[step=1]/story:opacity-100", "group-data-[step=2]/story:opacity-100"][i]}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            ))}
          </div>
          <div className="relative">
            <StoryPhone />
          </div>
        </div>
      </div>
    </section>
  );
}
