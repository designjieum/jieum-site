"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { testimonials } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Item = (typeof testimonials.items)[number];

const num = (n: number) => String(n).padStart(2, "0");

/** 원문 속 핵심 문장만 조금 더 밝게 (위에 크게 한 번 보여주므로 굵게 하지 않는다) */
function FullText({ text, highlight }: { text: string; highlight: string }) {
  const at = text.indexOf(highlight);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="text-paper/90">{highlight}</span>
      {text.slice(at + highlight.length)}
    </>
  );
}

function ReviewCard({ item, index }: { item: Item; index: number }) {
  const body = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const bodyId = `review-${index}-body`;

  // 접힌 상태(4줄)에서 글이 넘칠 때만 「전문 보기」를 보여준다
  useEffect(() => {
    const el = body.current!;
    const ro = new ResizeObserver(() => {
      if (!open) setLong(el.scrollHeight - el.clientHeight > 2);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  return (
    <li
      data-review
      aria-label={`${index + 1} / ${testimonials.items.length}`}
      // 카드 상자 대신 세로 구분선 하나로 나눈다 (첫 카드는 선 없음)
      className="flex w-[84%] shrink-0 snap-start border-l border-paper/12 pl-6 first:border-l-0 first:pl-0 md:w-[calc((100%-32px)/2.2)] md:pl-8 lg:w-[min(calc((100%-64px)/2.6),520px)] lg:pl-10"
    >
      <figure className="flex w-full flex-col">
        {/* 머리줄: 번호 ─ 업체명 · 업종 */}
        {/* 업체명이 길면 둘째 줄로 넘어가고, 번호와 선은 첫 줄 높이 가운데에 맞춘다 */}
        <figcaption className="flex items-start gap-3 text-sm leading-[1.5]">
          <span aria-hidden="true" className="flex h-[1lh] shrink-0 items-center gap-3">
            <span className="font-num font-medium leading-none tabular-nums text-steel">{num(index + 1)}</span>
            <span className="h-px w-6 bg-paper/25" />
          </span>
          <span className="min-w-0 break-keep">
            <span className="font-semibold text-paper">{item.name}</span>
            <span className="text-mist"> · {item.industry}</span>
          </span>
        </figcaption>

        <blockquote className="mt-8 md:mt-10">
          {/* 핵심 문장: 원문 위에 한 번 더 크게 */}
          <p className="text-lg font-semibold leading-[1.45] tracking-[-0.02em] text-paper text-balance break-keep lg:text-xl lg:leading-[1.4]">
            {item.highlight}
          </p>
          {/* 원문: 왼쪽 선이 있는 메모처럼 작게 */}
          <div
            id={bodyId}
            ref={body}
            className={`mt-8 whitespace-pre-line border-l border-steel/60 pl-4 text-base leading-[1.7] text-paper/65 text-pretty break-keep md:mt-10 ${open ? "" : "line-clamp-4"}`}
          >
            <FullText text={item.text} highlight={item.highlight} />
          </div>
        </blockquote>

        {(long || open) && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((v) => !v)}
            className="ml-3 mt-2 inline-flex min-h-11 items-center gap-1 self-start rounded-[4px] px-1 text-sm font-semibold leading-none text-steel transition-colors duration-300 ease-expo hover:text-paper"
          >
            {open ? testimonials.less : testimonials.more}
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.75}
              className={`size-4 transition-transform duration-300 ease-expo ${open ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </figure>
    </li>
  );
}

function NavButton({ dir, disabled, onClick }: { dir: "prev" | "next"; disabled: boolean; onClick: () => void }) {
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      aria-label={dir === "prev" ? testimonials.prev : testimonials.next}
      aria-controls="testimonials-track"
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border border-paper/20 text-paper transition-[border-color,background-color,opacity] duration-300 ease-expo hover:border-paper/50 hover:bg-paper/5 active:bg-paper/10 disabled:opacity-30 disabled:hover:border-paper/20 disabled:hover:bg-transparent"
    >
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-5" />
    </button>
  );
}

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const count = testimonials.items.length;

  const step = useCallback(() => {
    const el = track.current!;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement | undefined;
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  }, []);

  const sync = useCallback(() => {
    const el = track.current!;
    setActive(Math.min(count - 1, Math.round(el.scrollLeft / step())));
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, [count, step]);

  useEffect(() => {
    const el = track.current!;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current!.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  };

  // 등장: 카드가 오른쪽에서 차례로 들어온다
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-review]",
          { opacity: 0, x: 48 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: track.current, start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const progress = atEnd ? 1 : (active + 1) / count;

  return (
    <section
      ref={root}
      id="reviews"
      aria-labelledby="testimonials-title"
      className="section-y overflow-hidden bg-ink text-paper"
    >
      <div className="container-x">
        <div>
          <h2 id="testimonials-title" className="text-title max-w-[16em] font-bold text-balance break-keep">
            {testimonials.title}
          </h2>
          <p className="mt-4 max-w-[30em] text-base leading-[1.7] text-paper/75 text-pretty break-keep md:mt-6 md:text-lg md:leading-[1.6]">
            {testimonials.sub}
          </p>
        </div>
      </div>

      <ol
        id="testimonials-track"
        ref={track}
        role="region"
        aria-label={testimonials.region}
        tabIndex={0}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 [scrollbar-width:none] scroll-px-6 focus-visible:outline-none md:mt-16 md:gap-8 md:px-10 md:scroll-px-10 lg:gap-10 lg:px-[max(64px,calc((100%-1440px)/2+64px))] lg:scroll-px-[max(64px,calc((100%-1440px)/2+64px))] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.items.map((item, i) => (
          <ReviewCard key={item.name} item={item} index={i} />
        ))}
      </ol>

      {/* 진행 표시 + 넘기기 버튼 */}
      <div className="container-x mt-8 flex items-center gap-6 md:mt-12">
        <p aria-hidden="true" className="font-num text-sm leading-none tabular-nums">
          <span className="font-semibold text-paper">{num(active + 1)}</span>
          <span className="text-mist"> / {num(count)}</span>
        </p>
        <span aria-hidden="true" className="relative h-px flex-1 bg-paper/15">
          <span
            className="absolute inset-0 origin-left bg-paper transition-transform duration-500 ease-expo"
            style={{ transform: `scaleX(${progress})` }}
          />
        </span>
        <div className="flex gap-2">
          <NavButton dir="prev" disabled={active === 0} onClick={() => go(-1)} />
          <NavButton dir="next" disabled={atEnd} onClick={() => go(1)} />
        </div>
      </div>
    </section>
  );
}
