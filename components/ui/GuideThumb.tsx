import { categoryLabel, type Guide } from "@/lib/guides";

/**
 * 가이드 썸네일: 짙은 남색 판 위에 3D 오브제가 오른쪽 아래로 크게 걸치고,
 * 왼쪽 위에는 글 번호와 분류만 둔다 (제목은 썸네일 밖 카드 글자로 읽힌다).
 */
export default function GuideThumb({ guide, priority = false, className = "" }: { guide: Guide; priority?: boolean; className?: string }) {
  const n = String(guide.no).padStart(2, "0");
  return (
    <div
      className={`relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-ink bg-[radial-gradient(120%_90%_at_85%_100%,color-mix(in_oklab,var(--color-steel-deep)_55%,transparent),transparent_60%)] ${className}`}
    >
      {/* 얇은 가로선 (장식) */}
      <span aria-hidden="true" className="absolute inset-x-6 top-[38%] h-px bg-paper/8 md:inset-x-8" />
      <p className="absolute left-6 top-6 flex items-baseline gap-3 md:left-8 md:top-8">
        <span className="font-num text-[clamp(2rem,1.4rem+2vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-paper tabular-nums">{n}</span>
        <span className="text-xs font-semibold leading-none tracking-[0.04em] text-steel">{categoryLabel(guide.category)}</span>
      </p>

      <img
        src={guide.thumb.src}
        alt={guide.thumb.alt}
        width={800}
        height={800}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="absolute -bottom-[10%] right-[2%] aspect-square w-[58%] object-contain drop-shadow-[0_24px_32px_color-mix(in_oklab,var(--color-ink)_70%,transparent)] transition-transform duration-700 ease-expo group-hover:-translate-y-2 group-hover:rotate-[-3deg]"
      />
    </div>
  );
}
