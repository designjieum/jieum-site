"use client";

import { useEffect, useId, useState } from "react";

/** anchor: 질문별 고유 주소 (#faq-price-2). 주소로 들어오면 그 질문을 펼친다 */
type Item = { q: string; a: string; anchor?: string };

/** 아코디언: button + aria-expanded, 펼침은 grid-template-rows 0fr → 1fr */
/** defaultOpen: 처음부터 펼쳐 둘 질문 번호 (null이면 모두 접힘) */
export default function Faq({ items, defaultOpen = 0 }: { items: readonly Item[]; defaultOpen?: number | null }) {
  const base = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen === null ? [] : [defaultOpen]));

  useEffect(() => {
    const hash = decodeURIComponent(location.hash.slice(1));
    const i = items.findIndex((it) => it.anchor === hash);
    if (i >= 0) setOpen((prev) => new Set(prev).add(i));
  }, [items]);

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className="border-t border-ink/15">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <li key={item.q} id={item.anchor} className="scroll-mt-28 border-b border-ink/10">
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group flex w-full items-start gap-4 py-6 text-left transition-colors duration-300 ease-expo hover:text-steel-deep md:gap-6"
              >
                <span className="flex-1 text-lg font-semibold leading-[1.5] tracking-[-0.01em] text-pretty">{item.q}</span>
                <span aria-hidden="true" className="relative flex h-[1lh] w-5 shrink-0 items-center text-lg leading-[1.5]">
                  <span className="absolute inset-x-0 h-[1.5px] bg-current" />
                  <span
                    className={`absolute inset-x-0 h-[1.5px] bg-current transition-transform duration-300 ease-expo ${isOpen ? "rotate-0" : "rotate-90"}`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-300 ease-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-[40em] pb-6 text-base md:pr-10 leading-[1.7] text-ink/75 text-pretty">
                  {item.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
