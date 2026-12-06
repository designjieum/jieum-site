import { SHOW_IMAGE_PLACEHOLDERS } from "@/lib/content";

type Props = {
  src: string;
  /** 자리표시 화면의 모양을 조금씩 다르게 */
  variant?: number;
  className?: string;
  decorative?: boolean;
  alt?: string;
  /** 실제 이미지가 준비된 곳은 false로 넘겨 자리표시를 끈다 */
  placeholder?: boolean;
  /** 첫 화면 이미지는 지연 로딩하지 않는다 */
  eager?: boolean;
};

/**
 * 휴대폰 프레임 + 화면 (9:19.5).
 * 실제 캡처가 준비되기 전에는 비율이 잡힌 자리표시 화면과 파일 이름을 보여준다.
 */
export default function PhoneScreen({
  src,
  variant = 0,
  className = "",
  decorative = true,
  alt = "",
  placeholder = SHOW_IMAGE_PLACEHOLDERS,
  eager = false,
}: Props) {
  const file = src.split("/").pop();
  return (
    // 모서리는 휴대폰 폭에 비례(폭의 10%)시켜, 작게 줄어든 화면에서도 둥글기가 과해지지 않게 한다.
    // 안쪽 화면은 테두리 여백(6px)만큼 작은 값으로 맞춰 바깥 곡선과 평행하게 둔다.
    <div className={`@container ${className}`}>
      <div className="relative rounded-[10cqw] border border-paper/12 bg-ink p-[6px] shadow-[0_24px_48px_-20px_var(--color-ink)]">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[max(4px,calc(10cqw-6px))] bg-paper/[0.04]">
          {placeholder ? (
            <Skeleton variant={variant} file={file} />
          ) : (
            <img
              src={src}
              alt={decorative ? "" : alt}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              width={425}
              height={921}
              className="size-full object-cover object-top"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function Skeleton({ variant, file }: { variant: number; file?: string }) {
  const v = variant % 3;
  return (
    <div aria-hidden="true" className="flex size-full flex-col gap-[6%] p-[9%]">
      <div className="flex items-center justify-between">
        <div className="h-[3px] w-[28%] rounded-full bg-paper/30" />
        <div className="h-[3px] w-[10%] rounded-full bg-paper/20" />
      </div>
      <div
        className={`w-full rounded-[10px] ${v === 1 ? "aspect-square bg-steel/25" : "aspect-[4/3] bg-steel/15"}`}
      />
      <div className="space-y-[5%]">
        <div className="h-[6px] w-[82%] rounded-full bg-paper/40" />
        <div className="h-[6px] w-[60%] rounded-full bg-paper/40" />
        <div className="h-[3px] w-[90%] rounded-full bg-paper/15" />
        <div className="h-[3px] w-[70%] rounded-full bg-paper/15" />
      </div>
      <div className="h-[9%] w-full rounded-[8px] bg-steel/55" />
      {v !== 2 && (
        <div className="grid grid-cols-2 gap-[6%]">
          <div className="aspect-square rounded-[8px] bg-paper/8" />
          <div className="aspect-square rounded-[8px] bg-paper/8" />
        </div>
      )}
      <span className="mt-auto text-center font-num text-[9px] leading-none tracking-[0.06em] text-paper/35">
        {file}
      </span>
    </div>
  );
}
