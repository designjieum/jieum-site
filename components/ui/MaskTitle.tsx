"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Props = {
  lines: string[];
  className?: string;
  /** 줄마다 따로 줄 클래스 (예: 둘째 줄만 강조색) */
  lineClass?: (i: number) => string;
  delay?: number;
};

/**
 * 페이지 첫 제목: 줄 단위 마스크 리빌.
 * 시작 상태는 globals.css의 .js-motion [data-hero-line] 규칙이 잡아 깜빡임이 없다.
 */
export default function MaskTitle({ lines, className = "", lineClass, delay = 0.1 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hero-line] > span",
          // CSS 시작 상태(translate 110%)를 GSAP이 px 값 y로 읽어 남기므로 y를 0으로 함께 지운다
          { y: 0, yPercent: 110 },
          { y: 0, yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.1, delay },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <h1 ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={line} data-hero-line aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
          <span className={`block ${lineClass?.(i) ?? ""}`}>{line}</span>
        </span>
      ))}
    </h1>
  );
}
