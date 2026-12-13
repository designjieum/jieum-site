"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import Crumb from "../ui/Crumb";
import CtaButton from "../ui/CtaButton";
import SmartLink from "../ui/SmartLink";
import { caseLabels, casePage, caseReview, cases, pricing } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Case = (typeof cases)[number];
const num = (i: number) => String(i + 1).padStart(2, "0");
/** PC 캡처 프레임 비율 (가로 960 기준 세로 600) */
const FRAME_H = 600;

/* ── 1. 히어로: 왼쪽 업체 정보 · 첫 화면 한 줄, 오른쪽 목업이 크게 ── */
function CaseHero({ c }: { c: Case }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out", duration: 1.1 } })
          .fromTo("[data-hero-shot]", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
          .fromTo("[data-hero-shot] img", { scale: 1.2 }, { scale: 1 }, 0)
          .from("[data-hero-text] > *", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.2);
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} aria-labelledby="case-title" className="bg-ink pb-24 pt-32 text-paper lg:pb-32 lg:pt-40">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div data-hero-text className="lg:col-span-5">
          <Crumb items={[{ label: casePage.crumb, href: "/work/" }, { label: c.industry }]} />
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm leading-none text-paper/65">
            <span>{c.industry}</span>
            {c.region && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-paper/25" />
                <span>{c.region}</span>
              </>
            )}
            {c.live && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-paper/25" />
                <span className="flex items-center gap-1.5 font-medium text-steel">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-steel" />
                  {caseLabels.live}
                </span>
              </>
            )}
            {!c.live && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-paper/25" />
                <span>{casePage.conceptTag}</span>
              </>
            )}
          </p>
          <h1 id="case-title" className="mt-6 text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] font-bold leading-[1.2] tracking-[-0.03em] text-balance break-keep">
            {c.name}
          </h1>
          <div className="mt-8 border-l-2 border-steel pl-5">
            <p className="text-sm font-semibold leading-none text-steel">{caseLabels.firstLine}</p>
            <p className="mt-3 text-lg leading-[1.6] text-paper/85 text-pretty break-keep md:text-xl md:leading-[1.55]">「{c.firstLine}」</p>
          </div>
          {c.url && (
          <SmartLink
            href={c.url}
            className="group mt-10 inline-flex h-14 w-full items-center justify-center gap-2 whitespace-nowrap rounded-[6px] border border-paper/30 px-8 text-base font-semibold leading-none text-paper transition-[border-color,background-color] duration-300 ease-expo hover:border-paper/70 hover:bg-paper/8 active:scale-[0.98] md:w-auto"
          >
            {caseLabels.site}
            <span className="sr-only">{caseLabels.siteNewTab}</span>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-4 transition-transform duration-300 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </SmartLink>
          )}
        </div>
        <div data-hero-shot className="overflow-hidden rounded-[12px] lg:col-span-7">
          <img src={c.thumb} alt={`${c.name} 홈페이지 PC·휴대폰 화면`} width={800} height={800} className="aspect-square w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ── 2. 제작 정보 + 의뢰 당시 상황 + 인터뷰에서 찾은 이유 ── */
function Overview({ c }: { c: Case }) {
  const plan = pricing.plans.find((p) => p.name === c.plan);
  const extra = /게시판|다국어/.test(c.pages);
  const price = plan ? plan.price + plan.unit : casePage.priceTbd;
  const spec: [string, string, string?][] = [
    [casePage.spec.plan, c.plan],
    [casePage.spec.price, price, plan && extra ? casePage.priceExtra : undefined],
    [casePage.spec.pages, c.pages],
    [casePage.spec.period, c.period],
  ];
  return (
    <section aria-label={casePage.specTitle} className="section-y bg-paper text-ink">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-8 border-y border-ink/12 py-8 lg:grid-cols-4">
          {spec.map(([k, v, sub]) => (
            <div key={k}>
              <dt className="text-sm leading-none text-ink/55">{k}</dt>
              <dd className="mt-3 text-base font-semibold leading-[1.5] text-pretty break-keep">
                {v}
                {sub && <span className="mt-1 block text-sm font-normal leading-[1.5] text-ink/55">{sub}</span>}
              </dd>
            </div>
          ))}
        </dl>
        {/* 상황과 이유: 왼쪽 라벨 + 오른쪽 본문의 두 줄 표. 이유는 첫 문장(무엇)만 굵게, 뒤 문장(어떻게)은 보통 굵기로 */}
        <div className="mt-16 lg:mt-24">
          {[
            { label: c.live ? casePage.situationLabel : casePage.conceptSituationLabel, text: c.situation, lead: false },
            { label: c.live ? casePage.reasonLabel : casePage.conceptReasonLabel, text: c.reason, lead: true },
          ].map(({ label, text, lead }, i) => {
            const cut = lead ? text.indexOf(". ") : -1;
            return (
              <div key={label} className={`grid gap-4 py-8 md:py-10 lg:grid-cols-12 lg:gap-8 ${i ? "border-t border-ink/12" : ""}`}>
                <h2 className={`flex items-center gap-3 text-sm font-semibold leading-none lg:col-span-3 lg:h-[calc(1.125rem*1.7)] lg:text-base ${lead ? "text-steel-deep" : "text-ink/55"}`}>
                  <span aria-hidden="true" className="font-num tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </h2>
                <p className="max-w-[38em] text-base leading-[1.75] text-ink/70 text-pretty break-keep lg:col-span-9 md:text-lg md:leading-[1.7]">
                  {cut > 0 ? (
                    <>
                      <strong className="font-semibold text-ink">{text.slice(0, cut + 1)}</strong> {text.slice(cut + 2)}
                    </>
                  ) : (
                    text
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── 3. 화면 해설: PC 화면 프레임이 고정되고, 해설을 넘길 때마다 그 위치로 화면이 움직인다 ── */
function ShotCrop({ c, src, y }: { c: Case; src: string; y: number }) {
  const top = Math.min(y, c.pcH - FRAME_H);
  return (
    <div className="relative aspect-[960/600] overflow-hidden rounded-[6px] bg-paper/5">
      <img
        src={src}
        alt=""
        loading="lazy"
        width={960}
        height={c.pcH}
        className="absolute left-0 w-full"
        style={{ top: `${(-top / FRAME_H) * 100}%` }}
      />
    </div>
  );
}

function Notes({ c, src }: { c: Case; src: string }) {
  const root = useRef<HTMLElement>(null);
  const shot = useRef<HTMLImageElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const maxTop = Math.max(0, c.pcH - FRAME_H);
  useGSAP(
    () => {
      const img = shot.current;
      const ol = list.current;
      if (!img || !ol) return;
      const toPercent = (top: number) => (-Math.min(top, maxTop) / c.pcH) * 100;
      const mm = gsap.matchMedia();
      /*
       * 데스크톱: 스크롤하는 만큼 PC 화면이 처음부터 끝(푸터)까지 이어서 내려간다.
       * 각 해설이 화면 가운데에 올 때 그 해설의 위치(y)에 닿고, 해설 사이 구간은 그 사이 섹션을 지나간다.
       */
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const notes = gsap.utils.toArray<HTMLElement>("[data-note]", ol);
        let anchors: { at: number; top: number }[] = [];
        const measure = () => {
          const base = ol.getBoundingClientRect().top;
          const pts = notes.map((el, i) => {
            const r = el.getBoundingClientRect();
            return { at: r.top - base + r.height / 2, top: Math.min(c.notes[i].y, maxTop) };
          });
          anchors = [{ at: 0, top: 0 }, ...pts, { at: ol.offsetHeight, top: maxTop }];
        };
        const move = gsap.quickTo(img, "yPercent", { duration: 0.5, ease: "power3.out" });
        gsap.set(img, { yPercent: 0 });
        ScrollTrigger.create({
          trigger: ol,
          start: "top center",
          end: "bottom center",
          onRefresh: measure,
          onUpdate: (self) => {
            if (!anchors.length) measure();
            const pos = self.progress * ol.offsetHeight;
            let i = 0;
            while (i < anchors.length - 2 && pos > anchors[i + 1].at) i++;
            const p = anchors[i];
            const n = anchors[i + 1];
            const t = n.at === p.at ? 1 : Math.min(1, Math.max(0, (pos - p.at) / (n.at - p.at)));
            move(toPercent(p.top + (n.top - p.top) * t));
            /* 화면 가운데를 지난 마지막 해설이 지금 해설 */
            let cur = 0;
            notes.forEach((_, k) => {
              if (pos >= anchors[k + 1].at - 80) cur = k;
            });
            setActive(cur);
          },
        });
      });
      /* 움직임 줄이기: 해설이 바뀔 때만 그 위치로 바로 바꾼다 */
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: reduce)", () => {
        gsap.utils.toArray<HTMLElement>("[data-note]", ol).forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => {
              if (!self.isActive) return;
              setActive(i);
              gsap.set(img, { yPercent: toPercent(c.notes[i].y) });
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [c.slug] },
  );
  return (
    <section ref={root} aria-labelledby="notes-title" className="section-y bg-ink text-paper">
      <div className="container-x">
        <h2 id="notes-title" className="text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-bold leading-[1.25] tracking-[-0.03em] text-balance break-keep">
          <span className="block text-paper/55">{casePage.notesTitle[0]}</span>
          <span className="block">{casePage.notesTitle[1]}</span>
        </h2>
        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* 고정 PC 화면 (데스크톱): 스크롤에 맞춰 페이지 처음부터 끝까지 내려간다 */}
          <div aria-hidden="true" className="hidden lg:sticky lg:top-[calc(50svh-240px)] lg:col-span-7 lg:block lg:self-start">
            <div className="rounded-[10px] border border-paper/12 bg-paper/[0.03] p-2">
              <div className="flex items-center gap-1.5 px-1 pb-2">
                <span className="size-2 rounded-full bg-paper/20" />
                <span className="size-2 rounded-full bg-paper/20" />
                <span className="size-2 rounded-full bg-paper/20" />
                <span className="ml-3 text-xs leading-none text-paper/40">{casePage.notesBrowser}</span>
              </div>
              <div className="relative aspect-[960/600] overflow-hidden rounded-[6px] bg-paper/5">
                <img ref={shot} src={src} alt="" loading="lazy" width={960} height={c.pcH} className="absolute left-0 top-0 w-full will-change-transform" />
              </div>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-1.5">
              <span className="font-num text-sm font-semibold leading-none text-steel tabular-nums">{num(active)}</span>
              {c.notes.map((_, i) => (
                <span key={i} className={`h-0.5 w-4 rounded-full transition-colors duration-300 ease-expo ${active === i ? "bg-steel" : "bg-paper/20"}`} />
              ))}
            </p>
          </div>

          <div className="lg:col-span-5">
            <ol ref={list}>
              {c.notes.map((n, i) => (
                <li key={n.title} data-note className="border-t border-paper/12 py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[55svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0">
                  <div className="mb-8 lg:hidden">
                    {n.shot ? (
                      <img src={n.shot.src} alt="" loading="lazy" width={960} height={n.shot.h} className="block h-auto w-full rounded-[6px] bg-paper/5" />
                    ) : (
                      <ShotCrop c={c} src={src} y={n.y} />
                    )}
                  </div>
                  <h3 className="text-xl lg:grid lg:grid-cols-[2.5rem_1fr] lg:items-start font-bold leading-[1.45] tracking-[-0.02em] text-pretty break-keep md:text-2xl md:leading-[1.4]">
                    <span className="mb-3 flex items-center lg:mb-0 lg:h-[1lh]">
                      <span className={`font-num text-sm font-semibold leading-none tabular-nums transition-colors duration-300 ease-expo ${active === i ? "text-steel" : "text-steel lg:text-paper/35"}`}>{num(i)}</span>
                    </span>
                    {n.title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.75] text-paper/75 lg:pl-10 text-pretty break-keep">{n.text}</p>
                </li>
              ))}
              {/* 마지막 해설 뒤로 PC 화면이 푸터까지 내려갈 여유 */}
              <li aria-hidden="true" className="hidden lg:block lg:h-[45svh]" />
            </ol>

            {/* 휴대폰·태블릿: PC 화면 전체를 직접 넘겨 본다 */}
            <div className="mt-6 border-t border-paper/12 pt-10 lg:hidden">
              <h3 className="text-xl font-bold leading-[1.45] tracking-[-0.02em] text-pretty break-keep md:text-2xl md:leading-[1.4]">{casePage.pcFullTitle}</h3>
              <div
                data-lenis-prevent
                tabIndex={0}
                role="region"
                aria-label={casePage.pcFullLabel}
                className="mt-6 h-[min(70svh,560px)] overflow-y-auto overscroll-contain rounded-[6px] border border-paper/12 bg-paper/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel"
              >
                <img src={src} alt="" loading="lazy" width={960} height={c.pcH} className="block w-full" />
              </div>
              <p className="mt-3 text-sm leading-[1.6] text-paper/55">{casePage.pcFullLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. 휴대폰 화면 직접 넘겨 보기 + 사장님 후기 + 상담 ── */
function MobileAndVoice({ c }: { c: Case }) {
  /* 후기는 운영 중인 실제 고객 사례에만 붙인다 */
  const review = c.live ? caseReview(c.name) : undefined;
  return (
    <section aria-labelledby="mobile-title" className={`section-y bg-paper text-ink ${c.notes.length && c.pcShot ? "" : "border-t border-ink/10"}`}>
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="mx-auto w-[min(360px,88vw)] rounded-[36px] lg:w-[300px] border border-ink/10 bg-ink p-[7px] shadow-[0_32px_64px_-32px_color-mix(in_oklab,var(--color-ink)_60%,transparent)]">
            <div
              tabIndex={0}
              data-lenis-prevent
              aria-label={casePage.mobileFrameLabel}
              className="aspect-[9/19.5] overflow-y-auto overscroll-contain rounded-[29px] bg-paper [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel-deep [&::-webkit-scrollbar]:hidden"
            >
              <img src={c.mobileShot} alt={`${c.name} 홈페이지 휴대폰 화면 전체`} loading="lazy" className="block w-full" />
            </div>
          </div>
        </div>
        <div className="contents lg:order-2 lg:col-span-6 lg:col-start-7 lg:block">
          <div className="order-1">
          <h2 id="mobile-title" className="text-title font-bold text-balance">
            {casePage.mobileTitle}
          </h2>
          <p className="mt-4 max-w-[32em] text-base leading-[1.7] text-ink/70 text-pretty break-keep md:text-lg">{casePage.mobileSub}</p>
          </div>

          {review && (
            <figure className="order-3 border-t border-ink/12 pt-8 lg:mt-12">
              <figcaption className="flex items-center gap-2 text-sm font-semibold leading-none text-steel-deep">
                <Quote aria-hidden="true" strokeWidth={1.75} className="size-4" />
                {casePage.reviewLabel}
              </figcaption>
              <blockquote className="mt-5 whitespace-pre-line text-base leading-[1.75] text-ink/70 text-pretty break-keep md:text-[17px]">
                {/* 후기의 핵심 문장(highlight)만 굵고 진하게, 나머지는 보통 굵기로 */}
                {review.text.includes(review.highlight) ? (
                  <>
                    {review.text.split(review.highlight)[0]}
                    <strong className="font-semibold text-ink">{review.highlight}</strong>
                    {review.text.split(review.highlight).slice(1).join(review.highlight)}
                  </>
                ) : (
                  review.text
                )}
              </blockquote>
              <p className="mt-4 text-sm leading-[1.5] text-ink/55">
                {review.name} {("who" in review && review.who) || casePage.reviewWho} · {("source" in review && review.source) || casePage.reviewSource}
              </p>
            </figure>
          )}

          <div className="order-4 rounded-[12px] bg-ink p-6 lg:mt-12 text-paper md:p-8">
            <p className="text-xl font-bold leading-[1.4] tracking-[-0.02em] text-balance break-keep">{casePage.ctaTitle}</p>
            <p className="mt-2 text-base leading-[1.6] text-paper/70 text-pretty">{casePage.ctaSub}</p>
            <div className="mt-6 grid gap-3 md:grid-cols-2 lg:flex lg:flex-wrap">
              <CtaButton className="w-full lg:w-auto" />
              <a
                href={casePage.priceLink.href}
                className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-[6px] border border-paper/30 px-8 text-base font-semibold leading-none transition-[border-color,background-color] duration-300 ease-expo hover:border-paper/70 hover:bg-paper/8 active:scale-[0.98]"
              >
                {casePage.priceLink.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 5. 다음 사례 · 목록으로 ── */
function NextCase({ next }: { next: Case }) {
  return (
    <nav aria-label={casePage.next} className="border-t border-ink/10 bg-paper text-ink">
      <div className="container-x grid gap-8 py-16 md:grid-cols-2 md:items-center lg:py-24">
        <a
          href="/work/"
          className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold leading-none text-ink/70 transition-colors duration-300 ease-expo hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" strokeWidth={1.75} className="size-4 transition-transform duration-300 ease-expo group-hover:-translate-x-1" />
          {casePage.back}
        </a>
        <a href={`/work/${next.slug}/`} className="group flex items-center gap-5 md:justify-self-end">
          <span className="size-20 shrink-0 overflow-hidden rounded-[8px] bg-ink md:size-24">
            <img src={next.thumb} alt="" loading="lazy" width={800} height={800} className="size-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.06]" />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-none text-steel-deep">{casePage.next}</span>
            <span className="mt-3 flex items-center gap-2 text-xl font-bold leading-[1.3] tracking-[-0.02em]">
              {next.name}
              <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-5 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
            </span>
            <span className="mt-2 block text-sm leading-none text-ink/55">{next.industry}</span>
          </span>
        </a>
      </div>
    </nav>
  );
}

export default function CasePage({ slug }: { slug: string }) {
  const index = cases.findIndex((c) => c.slug === slug);
  const c = cases[index];
  const next = cases[(index + 1) % cases.length];
  return (
    <>
      <CaseHero c={c} />
      <Overview c={c} />
      {c.notes.length > 0 && c.pcShot && <Notes c={c} src={c.pcShot} />}
      <MobileAndVoice c={c} />
      <NextCase next={next} />
    </>
  );
}
