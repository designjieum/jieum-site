"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CalendarCheck, Dog, Menu, Phone } from "lucide-react";
import { serviceDemo as d, solution } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * 예시 업체 휴대폰 화면.
 * state 0 바꾸기 전 / 1 찾습니다(인터뷰 메모가 올라옴) / 2 씁니다(제목이 바뀜) / 3 누르게 합니다(버튼 바가 올라옴)
 * 모든 전환은 CSS 트랜지션으로, 단계마다 지연을 달리해 순서대로 일어나게 한다.
 */
function DemoPhone({ state, className = "" }: { state: number; className?: string }) {
  const p = d.phone;
  const memo = state === 1;
  const written = state >= 2;
  const pressed = state >= 3;
  const t = "transition-[opacity,transform,clip-path,background-size,text-decoration-color] ease-expo motion-reduce:transition-none";

  return (
    <div aria-hidden="true" className={`@container ${className}`}>
      <div className="relative rounded-[10cqw] border border-ink/15 bg-ink p-[6px] shadow-[0_40px_80px_-40px_color-mix(in_oklab,var(--color-ink)_60%,transparent)]">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[max(4px,calc(10cqw-6px))] bg-paper text-ink">
          {/* 상단 바 */}
          <div className="flex items-center justify-between px-[6cqw] pb-[4cqw] pt-[9cqw]">
            <span className="text-[4.4cqw] font-bold leading-none tracking-[-0.02em]">{d.shop}</span>
            <Menu strokeWidth={1.75} className="size-[5.2cqw] text-ink/55" />
          </div>

          {/* 대표 사진 자리 */}
          <div className="mx-[6cqw] grid aspect-[4/3] place-items-center rounded-[3cqw] bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-steel)_28%,var(--color-paper)),color-mix(in_oklab,var(--color-steel-deep)_22%,var(--color-paper)))]">
            <Dog strokeWidth={1.1} className="size-[18cqw] text-steel-deep/55" />
          </div>

          {/* 제목 + 설명: 전·후가 같은 칸에 겹쳐 있고, 차례로 바뀐다 */}
          <div className="mx-[6cqw] mt-[6cqw] grid">
            <div
              className={`[grid-area:1/1] duration-300 ${t} ${written ? "opacity-0 delay-[550ms]" : "opacity-100 delay-0"}`}
            >
              <p
                className={`text-[6.2cqw] font-bold leading-[1.3] tracking-[-0.02em] text-ink/80 line-through decoration-[0.5cqw] duration-500 ${t} ${
                  written ? "decoration-steel-deep delay-100" : "decoration-transparent"
                }`}
              >
                {p.before.headline}
              </p>
              <p className="mt-[3cqw] text-[4cqw] leading-[1.6] text-ink/55">{p.before.body}</p>
            </div>
            <div
              className={`[grid-area:1/1] duration-700 ${t} ${
                written ? "translate-y-0 opacity-100 [clip-path:inset(0_0_0_0)] delay-[700ms]" : "translate-y-[4cqw] opacity-0 [clip-path:inset(0_0_100%_0)] delay-0"
              }`}
            >
              <p className="text-[6.2cqw] font-bold leading-[1.3] tracking-[-0.02em] text-ink text-balance break-keep">{p.after.headline}</p>
              <p className="mt-[3cqw] text-[4cqw] leading-[1.6] text-ink/70 break-keep">{p.after.body}</p>
              <div className="mt-[4cqw] flex flex-wrap gap-[2cqw]">
                {p.after.chips.map((c, i) => (
                  <span
                    key={c}
                    style={{ transitionDelay: written ? `${1000 + i * 120}ms` : "0ms" }}
                    className={`rounded-full border border-steel-deep/30 bg-steel/12 px-[3cqw] py-[1.6cqw] text-[3.2cqw] font-semibold leading-none text-steel-deep duration-500 ${t} ${
                      written ? "scale-100 opacity-100" : "scale-90 opacity-0"
                    }`}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 흔한 본문 자리 */}
          <div className="mx-[6cqw] mt-[7cqw] space-y-[2.4cqw]">
            <div className="h-[1.6cqw] w-[88%] rounded-full bg-ink/8" />
            <div className="h-[1.6cqw] w-[72%] rounded-full bg-ink/8" />
            <div className="h-[1.6cqw] w-[80%] rounded-full bg-ink/8" />
          </div>

          {/* 바꾸기 전: 맨 아래 글자로만 있는 연락처 */}
          <p
            className={`absolute inset-x-0 bottom-[7cqw] text-center text-[3.2cqw] leading-none text-ink/45 duration-300 ${t} ${
              pressed ? "opacity-0" : "opacity-100"
            }`}
          >
            {p.before.contact}
          </p>

          {/* 3. 누르게 합니다: 엄지가 닿는 자리에 버튼 바 */}
          <div
            style={{ transitionDelay: pressed ? "250ms" : "0ms" }}
            className={`absolute inset-x-0 bottom-0 flex gap-[2.4cqw] border-t border-ink/10 bg-paper px-[5cqw] pb-[6cqw] pt-[4cqw] duration-700 ${t} ${
              pressed ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <span className="relative flex h-[12cqw] flex-1 items-center justify-center gap-[1.6cqw] rounded-[2.4cqw] bg-steel-deep text-[3.8cqw] font-semibold leading-none text-paper">
              {pressed && <span className="demo-tap absolute -inset-[1.2cqw] rounded-[3.4cqw] border-2 border-steel-deep/60" />}
              <Phone strokeWidth={2} className="relative size-[4cqw]" />
              <span className="relative">{p.buttons.call}</span>
            </span>
            <span className="flex h-[12cqw] flex-1 items-center justify-center gap-[1.6cqw] rounded-[2.4cqw] border border-ink/20 text-[3.8cqw] font-semibold leading-none">
              <CalendarCheck strokeWidth={2} className="size-[4cqw]" />
              {p.buttons.book}
            </span>
          </div>

          {/* 1. 찾습니다: 인터뷰 메모가 아래에서 올라온다 */}
          <div
            className={`absolute inset-x-0 bottom-0 rounded-t-[5cqw] bg-ink px-[6cqw] pb-[8cqw] pt-[6cqw] text-paper duration-700 ${t} ${
              memo ? "translate-y-0" : "translate-y-[105%]"
            }`}
          >
            <p className="text-[3.4cqw] font-semibold leading-none tracking-[0.04em] text-mist">{p.memo.title}</p>
            <ul className="mt-[4cqw] space-y-[3.6cqw]">
              {p.memo.qa.map((x, i) => (
                <li
                  key={x.q}
                  style={{ transitionDelay: memo ? `${300 + i * 160}ms` : "0ms" }}
                  className={`duration-500 ${t} ${memo ? "translate-y-0 opacity-100" : "translate-y-[3cqw] opacity-0"}`}
                >
                  <p className="text-[3.4cqw] leading-[1.4] text-paper/60">{x.q}</p>
                  <p className="mt-[1cqw] text-[4cqw] font-semibold leading-[1.4] break-keep">{x.a}</p>
                </li>
              ))}
            </ul>
            <div
              style={{ transitionDelay: memo ? "850ms" : "0ms" }}
              className={`mt-[5cqw] border-t border-paper/15 pt-[4cqw] duration-500 ${t} ${memo ? "opacity-100" : "opacity-0"}`}
            >
              <p className="text-[3.4cqw] font-semibold leading-none text-steel">{p.memo.reasonLabel}</p>
              <p className="mt-[2cqw] text-[4.4cqw] font-bold leading-[1.45] tracking-[-0.02em] break-keep">
                {/* 형광펜이 그어지듯 칠해진다 */}
                <span
                  style={{ transitionDelay: memo ? "1150ms" : "0ms" }}
                  className={`bg-[linear-gradient(var(--color-steel-deep),var(--color-steel-deep))] bg-no-repeat bg-[position:0_88%] [box-decoration-break:clone] duration-700 ${t} ${
                    memo ? "bg-[length:100%_42%]" : "bg-[length:0%_42%]"
                  }`}
                >
                  {p.memo.reason}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 모바일·태블릿: 단계마다 휴대폰을 하나씩 두고, 화면에 들어오면 이전 상태에서 이 단계 상태로 바뀐다 */
function StepPhone({ step }: { step: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(step - 1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState(step);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) timer = window.setTimeout(() => setState(step), 350);
      },
      { threshold: 0.55 },
    );
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [step]);
  return (
    <div ref={ref} className="mt-10 lg:hidden">
      <DemoPhone state={state} className="mx-auto w-[min(300px,80vw)]" />
    </div>
  );
}

export default function ServiceDemo() {
  const root = useRef<HTMLElement>(null);
  const [state, setState] = useState(0);
  const [view, setView] = useState<"before" | "after" | null>(null);
  const shown = view === "before" ? 0 : view === "after" ? 3 : state;

  // 데스크톱: 왼쪽 단계 글이 화면 가운데를 지날 때마다 오른쪽 휴대폰이 그 단계로 바뀐다
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-demo-step]").forEach((el, i) => {
          const go = () => {
            setState(i + 1);
            setView(null);
          };
          ScrollTrigger.create({
            trigger: el,
            start: "center 62%",
            end: "bottom 40%",
            onEnter: go,
            onEnterBack: go,
            onLeaveBack: i === 0 ? () => setState(0) : undefined,
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="demo-title" className="section-y bg-paper text-ink">
      <div className="container-x">
        <div className="grid gap-x-16 lg:grid-cols-2">
          {/* 왼쪽: 제목 + 3단계 */}
          <div>
            <h2 id="demo-title" className="text-title max-w-[16em] font-bold text-balance break-keep">
              {d.title.map((l, i) => (
                <span key={l} className={i === 0 ? "block text-ink/55" : "block"}>
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-base leading-[1.6]">
              <span className="rounded-[4px] bg-ink px-2 py-1 text-xs font-semibold leading-none text-paper">{d.label}</span>
              <span className="font-bold">{d.shop}</span>
              <span className="text-ink/60">· {d.shopDesc}</span>
            </p>
            <p className="mt-2 text-sm leading-[1.6] text-ink/55 text-pretty">{d.note}</p>

            <ol className="mt-12 lg:mt-0">
              {solution.steps.map((s, i) => {
                const on = state === i + 1;
                return (
                  <li
                    key={s.title}
                    data-demo-step
                    className="border-t border-ink/10 py-12 last:border-b lg:flex lg:min-h-[68svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-16 lg:last:border-b-0"
                  >
                    <div className={`transition-opacity duration-500 ease-expo lg:opacity-35 ${on ? "lg:opacity-100" : ""}`}>
                      <p className="flex items-center gap-4">
                        <span className="font-num text-[clamp(2.441rem,1.8rem+2.4vw,3.815rem)] font-semibold leading-none tracking-[-0.05em] text-steel-deep tabular-nums">
                          {num(i)}
                        </span>
                        <span className="h-px w-12 bg-steel-deep/40" />
                      </p>
                      <h3 className="mt-6 text-[clamp(1.953rem,1.4rem+2vw,3.052rem)] font-bold leading-[1.25] tracking-[-0.03em]">{s.title}</h3>
                      <p className="mt-4 max-w-[28em] text-lg leading-[1.6] text-ink/75 text-pretty break-keep md:text-xl md:leading-[1.6]">{s.text}</p>
                      <div className="mt-8 max-w-[30em] border-l-2 border-steel-deep pl-4">
                        <p className="text-sm font-semibold leading-none text-steel-deep">{d.exampleLabel}</p>
                        <p className="mt-3 text-base leading-[1.7] text-ink/80 text-pretty break-keep">{d.steps[i]}</p>
                      </div>
                    </div>
                    <StepPhone step={i + 1} />
                  </li>
                );
              })}
            </ol>
          </div>

          {/* 오른쪽(데스크톱): 화면에 고정된 휴대폰 + 전후 비교 */}
          <div className="hidden lg:block">
            <div className="sticky top-[max(96px,calc(50svh-min(325px,(100svh-200px)/2)-28px))] flex flex-col items-center gap-6 pt-16">
              <DemoPhone state={shown} className="w-[min(300px,calc((100svh-200px)*9/19.5))]" />
              <div role="group" aria-label={d.toggleLabel} className="flex rounded-[6px] border border-ink/15 p-1">
                {(["before", "after"] as const).map((k) => {
                  const active = k === "before" ? shown === 0 : shown === 3;
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setView(k)}
                      className="min-h-10 rounded-[4px] px-4 text-sm font-semibold leading-none text-ink/60 transition-colors duration-300 ease-expo hover:text-ink aria-pressed:bg-ink aria-pressed:text-paper"
                    >
                      {d.toggle[k]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
