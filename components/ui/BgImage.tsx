import { SHOW_IMAGE_PLACEHOLDERS } from "@/lib/content";

type Props = {
  desktop: string;
  mobile?: string;
  /** 장식용 배경이면 빈 문자열 */
  alt?: string;
  /** 첫 화면 이미지만 true (지연 로딩하지 않음) */
  priority?: boolean;
  note?: string;
  className?: string;
  /** 모바일 초점 위치 */
  mobilePosition?: string;
};

/** 배경 이미지: <picture> + object-cover. 실제 이미지 전에는 자리표시 화면을 보여준다. */
export default function BgImage({
  desktop,
  mobile,
  alt = "",
  priority = false,
  note,
  className = "",
  mobilePosition = "50% 50%",
}: Props) {
  if (SHOW_IMAGE_PLACEHOLDERS) {
    const file = desktop.split("/").pop();
    return (
      <div
        aria-hidden="true"
        className={`size-full bg-ink bg-[repeating-linear-gradient(135deg,color-mix(in_oklab,var(--color-paper)_5%,transparent)_0_1px,transparent_1px_24px)] ${className}`}
      >
        <span className="absolute left-6 top-24 font-num text-xs leading-none tracking-[0.06em] text-paper/35 md:left-10">
          {file}
          {note ? ` · ${note}` : ""}
        </span>
      </div>
    );
  }
  return (
    <picture>
      {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
      <img
        src={desktop}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        width={2400}
        height={1200}
        style={{ ["--mpos" as string]: mobilePosition }}
        className={`size-full object-cover [object-position:var(--mpos)] md:object-center ${className}`}
      />
    </picture>
  );
}
