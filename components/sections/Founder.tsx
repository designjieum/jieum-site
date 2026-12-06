"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BgImage from "../ui/BgImage";
import { founder } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Founder() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 주연: 사진이 가운데 작은 창에서 화면 끝까지 열린다
        gsap.fromTo(
          "[data-founder-photo]",
          { clipPath: "inset(14% 18% 14% 18% round 16px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: 0.5 },
          },
        );
        gsap.fromTo(
          "[data-founder-photo] img, [data-founder-photo] > div",
          { scale: 1.2 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 10%", scrub: 0.5 },
          },
        );
      });
      // 강조 문장: 스크롤하는 만큼 단어가 차례로 진해진다 (태블릿 이상)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hl-word]",
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: "[data-hl]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="founder-title"
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-paper"
    >
      <div data-founder-photo className="absolute inset-0 -z-10 overflow-hidden">
        <BgImage
          desktop={founder.image.desktop}
          mobile={founder.image.mobile}
          note={founder.image.note}
          mobilePosition="70% 30%"
        />
        {/* 글자가 놓이는 아래쪽으로 갈수록 진해지는 남색 */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/10" />
      </div>

      <div className="container-x pb-[72px] pt-[40svh] lg:pb-32">
        <h2 id="founder-title" className="text-sm font-semibold leading-none tracking-[0.02em] text-steel">
          {founder.title}
        </h2>
        <div className="mt-6 max-w-[36em] space-y-1 text-base leading-[1.7] text-paper/80 text-pretty md:text-lg md:leading-[1.6]">
          {founder.intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>

        <p className="mt-12 text-sm font-semibold leading-none text-mist">{founder.lessonLead}</p>
        <p
          data-hl
          className="mt-4 max-w-[18em] text-[clamp(1.953rem,1rem+3.4vw,3.815rem)] font-bold leading-[1.25] tracking-[-0.03em] text-balance"
        >
          {founder.lesson.split(" ").map((w, i) => (
            <span key={i} data-hl-word className="inline">
              {w}{" "}
            </span>
          ))}
        </p>

        <div className="mt-12 flex flex-col gap-6 border-t border-paper/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[36em] text-base leading-[1.7] text-paper/80 text-pretty md:text-lg md:leading-[1.6]">
            {founder.closing.join(" ")}
          </p>
        </div>
      </div>
    </section>
  );
}
