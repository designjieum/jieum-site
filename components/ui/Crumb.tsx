import { ChevronRight } from "lucide-react";
import { breadcrumb } from "@/lib/content";

type Item = { label: string; href?: string };

/** 페이지 위치 표시. 마지막 항목은 현재 페이지 */
export default function Crumb({ items, tone = "dark" }: { items: Item[]; tone?: "dark" | "light" }) {
  const all: Item[] = [{ label: breadcrumb.home, href: "/" }, ...items];
  const dim = tone === "dark" ? "text-paper/60 hover:text-paper" : "text-ink/60 hover:text-ink";
  const cur = tone === "dark" ? "text-paper" : "text-ink";
  return (
    <nav aria-label="현재 위치">
      <ol className="flex flex-wrap items-center gap-2 text-sm font-medium leading-none">
        {all.map((it, i) => {
          const last = i === all.length - 1;
          return (
            <li key={it.label + i} className="flex items-center gap-2">
              {last || !it.href ? (
                <span aria-current={last ? "page" : undefined} className={cur}>
                  {it.label}
                </span>
              ) : (
                <a href={it.href} className={`inline-flex min-h-11 items-center transition-colors duration-300 ease-expo ${dim}`}>
                  {it.label}
                </a>
              )}
              {!last && <ChevronRight aria-hidden="true" strokeWidth={1.75} className="size-3.5 opacity-50" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
