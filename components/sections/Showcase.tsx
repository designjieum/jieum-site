"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import SmartLink from "../ui/SmartLink";
import { showcase } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Item = (typeof showcase.items)[number];

/** 모바일에서 처음 보여줄 카드 수 (나머지는 「더 보기」로 펼친다) */
const MOBILE_FIRST = 4;

/** 호버 시 캡처가 흐르는 속도 (화면에 보이는 px / 초). 작을수록 느리다 */
const SCROLL_SPEED = 130;

function ShowcaseCard({ item, index, hiddenOnMobile }: { item: Item; index: number; hiddenOnMobile: boolean }) {
  const titleId = `${item.id}-title`;
  // 준비 중인 사이트는 링크를 걸지 않는다 (호버 시 캡처 미리보기만 동작)
  const live = item.status === "live";
  const scroller = useRef<HTMLDivElement>(null);

  // 캡처 길이와 상관없이 같은 속도(SCROLL_SPEED)로 흐르게, 이동 거리에 맞춰 시간을 정한다
  useEffect(() => {
    const el = scroller.current!;
    const ro = new ResizeObserver(() => {
      const distance = el.offsetHeight - el.parentElement!.offsetHeight;
      const sec = Math.min(24, Math.max(6, distance / SCROLL_SPEED));
      el.style.setProperty("--scroll-dur", `${sec.toFixed(1)}s`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <li data-card className={hiddenOnMobile ? "max-md:hidden" : ""}>
      <article
        aria-labelledby={titleId}
        data-cursor-label={live ? showcase.cursor.live : showcase.cursor.soon}
        data-cursor-muted={!live}
        className="group/sc relative"
      >
        {/* 브라우저 창 */}
        <div data-frame className="[clip-path:inset(0)]">
          <div
            data-frame-inner
            className="overflow-hidden rounded-[6px] border border-ink/10 bg-ink transition-[border-color] duration-300 ease-expo group-hover/sc:border-ink/40 group-focus-within/sc:border-ink/40"
          >
            <div aria-hidden="true" className="flex h-7 items-center gap-3 border-b border-paper/8 px-3">
              <span className="flex gap-1.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-[6px] rounded-full bg-paper/15" />
                ))}
              </span>
              <span className="h-3 flex-1 rounded-[2px] bg-paper/[0.05]" />
            </div>

            {/* 화면: 마우스를 올리면 전체 캡처가 맨 아래까지 천천히 흐른다 */}
            <div className="relative aspect-[16/10] overflow-hidden [container-type:size]">
              <div
                ref={scroller}
                style={{ ["--scroll-dur" as string]: "9s" }}
                className="absolute inset-x-0 top-0 transition-transform duration-[1200ms] ease-expo will-change-transform group-hover/sc:translate-y-[calc(-100%+100cqh)] group-hover/sc:duration-(--scroll-dur) group-hover/sc:ease-[cubic-bezier(0.45,0,0.55,1)] group-focus-within/sc:translate-y-[calc(-100%+100cqh)] group-focus-within/sc:duration-(--scroll-dur) group-focus-within/sc:ease-[cubic-bezier(0.45,0,0.55,1)] group-data-[active=true]/sc:translate-y-[calc(-100%+100cqh)] group-data-[active=true]/sc:duration-(--scroll-dur) group-data-[active=true]/sc:ease-[cubic-bezier(0.45,0,0.55,1)] motion-reduce:!translate-y-0"
              >
                <img
                  src={item.shot}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={item.shotW}
                  height={item.shotH}
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 카드 아래: 1줄 업종 + 운영 상태, 2줄 업체명 (업체명이 카드 폭을 다 쓴다) */}
        <div className="mt-4">
          <div className="flex h-[21px] items-center justify-between gap-4 text-sm leading-none">
            <p className="min-w-0 truncate text-ink/60">{item.industry}</p>
            <div className="flex shrink-0 items-center gap-3">
              {live ? (
                <span className="flex items-center gap-2 font-medium text-steel-deep">
                  <span aria-hidden="true" className="relative flex size-2">
                    <span className="absolute inset-0 rounded-full bg-steel-deep/40 motion-safe:animate-ping" />
                    <span className="relative size-2 rounded-full bg-steel-deep" />
                  </span>
                  {showcase.status.live}
                </span>
              ) : (
                // 준비 중: 깜빡임 없는 빈 원으로 운영 중과 구분한다
                <span className="flex items-center gap-2 font-medium text-ink/60">
                  <span aria-hidden="true" className="size-2 rounded-full border border-ink/45" />
                  {showcase.status.soon}
                </span>
              )}
              {live && (
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="hidden size-[18px] text-ink/35 transition-[color,translate] duration-300 ease-expo group-hover/sc:-translate-y-0.5 group-hover/sc:translate-x-0.5 group-hover/sc:text-steel-deep md:block"
                />
              )}
            </div>
          </div>
          <h3 id={titleId} className="mt-2 text-lg font-bold leading-[1.4] tracking-[-0.02em] text-ink text-balance break-keep">
            {live ? (
              // 카드 전체가 실제 사이트로 가는 링크
              <SmartLink
                href={item.url}
                className="rounded-[2px] transition-colors duration-300 ease-expo after:absolute after:inset-0 after:rounded-[6px] after:content-[''] group-hover/sc:text-steel-deep focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-steel-deep"
              >
                {item.name}
                <span className="sr-only"> ({showcase.siteNewTab})</span>
              </SmartLink>
            ) : (
              item.name
            )}
          </h3>
        </div>
      </article>
    </li>
  );
}

export default function Showcase() {
  const root = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = showcase.items.length - MOBILE_FIRST;

  // 터치 기기(호버 없음): 화면 가운데를 지나는 카드의 캡처가 스스로 흐른다
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = root.current!.querySelectorAll<HTMLElement>("article");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.target as HTMLElement).setAttribute("data-active", String(e.isIntersecting))),
      { rootMargin: "-35% 0px -35% 0px" },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [expanded]);

  // 등장: 브라우저 창이 아래에서 위로 걷히며 드러난다 (주연 요소만)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.batch("[data-card]", {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            const frames = batch.map((c) => c.querySelector("[data-frame]"));
            const inners = batch.map((c) => c.querySelector("[data-frame-inner]"));
            gsap.fromTo(
              frames,
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.out", stagger: 0.08 },
            );
            gsap.fromTo(inners, { scale: 1.06 }, { scale: 1, duration: 1.2, ease: "expo.out", stagger: 0.08 });
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="showcase"
      aria-labelledby="showcase-title"
      className="section-y bg-paper text-ink"
    >
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <h2 id="showcase-title" className="text-title max-w-[16em] font-bold text-balance break-keep">
              {showcase.title}
            </h2>
            <p className="mt-4 max-w-[34em] text-base leading-[1.7] text-ink/70 text-pretty break-keep md:mt-6 md:text-lg md:leading-[1.6]">
              {showcase.sub}
            </p>
          </div>
          <a
            href={showcase.all.href}
            className="group hidden min-h-11 shrink-0 items-center gap-2 text-base font-semibold leading-none text-ink transition-colors duration-300 ease-expo hover:text-steel-deep lg:inline-flex"
          >
            {showcase.all.label}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1"
            />
          </a>
        </div>

        <p className="mt-12 hidden text-sm leading-[1.6] text-ink/60 [@media(hover:hover)]:md:block">{showcase.hoverHint}</p>

        <ul className="mt-12 grid gap-y-12 md:mt-8 md:grid-cols-3 md:gap-x-4 md:gap-y-16 lg:gap-x-6">
          {showcase.items.map((item, i) => (
            <ShowcaseCard key={item.id} item={item} index={i} hiddenOnMobile={!expanded && i >= MOBILE_FIRST} />
          ))}
        </ul>

        {/* 모바일: 나머지 카드 펼치기 */}
        {!expanded && hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-12 flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] border border-ink/20 text-base font-semibold leading-none text-ink transition-[border-color,background-color] duration-300 ease-expo hover:border-ink/40 active:bg-ink/5 md:hidden"
          >
            {showcase.more.replace("{n}", String(hiddenCount))}
            <ChevronDown aria-hidden="true" strokeWidth={1.75} className="size-4" />
          </button>
        )}

        <a
          href={showcase.all.href}
          className="group mt-8 flex min-h-11 items-center justify-center gap-2 text-base font-semibold leading-none text-ink transition-colors duration-300 ease-expo hover:text-steel-deep lg:hidden"
        >
          {showcase.all.label}
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
