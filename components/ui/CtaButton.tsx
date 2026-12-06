import { ArrowRight, MessageCircle } from "lucide-react";
import SmartLink from "./SmartLink";
import { cta, site } from "@/lib/content";

type Props = {
  /** dark: 남색 바탕 위 / light: 종이색 바탕 위 */
  tone?: "dark" | "light";
  size?: "md" | "sm";
  className?: string;
  id?: string;
  watch?: boolean;
  /** 섹션에 맞춘 버튼 문구 (없으면 공통 문구) */
  label?: string;
};

/** 페이지 전체에서 하나뿐인 주 CTA: [홈페이지 견적 확인하기] → 네이버 톡톡 */
export default function CtaButton({ tone = "dark", size = "md", className = "", id, watch, label }: Props) {
  const color =
    tone === "dark"
      ? "bg-steel text-ink hover:bg-paper"
      : "bg-steel-deep text-paper hover:bg-ink";
  const dims = size === "md" ? "h-14 px-8 gap-2 text-base" : "h-10 px-4 gap-2 text-sm";

  return (
    <SmartLink
      href={site.talkUrl}
      id={id}
      data-cta-watch={watch ? "" : undefined}
      className={`group inline-flex items-center justify-center whitespace-nowrap rounded-[6px] font-semibold tracking-[-0.01em] transition-[background-color,color,transform] duration-300 ease-expo active:scale-[0.98] ${color} ${dims} ${className}`}
    >
      {size === "md" && (
        <MessageCircle aria-hidden="true" strokeWidth={1.75} className="size-[18px] shrink-0" />
      )}
      <span className="leading-none">{label ?? cta.label}</span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.75}
        className={`shrink-0 transition-transform duration-300 ease-expo group-hover:translate-x-1 ${size === "md" ? "size-[18px]" : "size-4"}`}
      />
    </SmartLink>
  );
}
