"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * 사례 카드 위에서만 나타나는 「사이트 보기」 원.
 * 평소 커서(파란 화살표)는 globals.css에서 CSS로 그리고, 여기서는 [data-cursor-label] 위에서만
 * 화살표를 숨기고 글자가 든 원을 마우스 위치에 띄운다.
 * 마우스·트랙패드 기기에서만, 모션 줄이기 설정이면 켜지 않는다 (그때는 카드 위에서도 화살표 유지).
 */
export default function Cursor() {
  const bubble = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const root = document.documentElement;
    root.classList.add("has-bubble");
    const el = bubble.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, x: -200, y: -200, scale: 0 });

    const moveX = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3.out" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3.out" });
    let active: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element).closest<HTMLElement>("[data-cursor-label]");
      if (target !== active) {
        if (target) {
          // 원이 나타날 때는 멀리서 날아오지 않게 마우스 위치에서 바로 시작한다
          if (!active) {
            gsap.set(el, { x: e.clientX, y: e.clientY });
            moveX(e.clientX, e.clientX);
            moveY(e.clientY, e.clientY);
          }
          label.current!.textContent = target.dataset.cursorLabel ?? "";
          el.dataset.muted = target.dataset.cursorMuted ?? "false";
        }
        gsap.to(el, { scale: target ? 1 : 0, duration: target ? 0.45 : 0.25, ease: "expo.out", overwrite: "auto" });
        active = target;
      }
      moveX(e.clientX);
      moveY(e.clientY);
    };
    const onLeave = () => {
      active = null;
      gsap.to(el, { scale: 0, duration: 0.25, ease: "expo.out", overwrite: "auto" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-bubble");
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={bubble}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex size-24 scale-0 items-center justify-center rounded-full bg-steel-deep text-paper shadow-[0_8px_24px_-8px_color-mix(in_oklab,var(--color-ink)_45%,transparent)] data-[muted=true]:bg-mist data-[muted=true]:text-ink"
    >
      <span ref={label} className="whitespace-nowrap text-sm font-semibold leading-none tracking-[-0.01em]" />
    </div>
  );
}
