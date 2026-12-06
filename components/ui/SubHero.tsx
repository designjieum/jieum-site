import Crumb from "./Crumb";
import CtaButton from "./CtaButton";
import MaskTitle from "./MaskTitle";
import ShaderBg from "./ShaderBg";

type Props = {
  /** 제목 요소 id (섹션 aria-labelledby와 연결) */
  id: string;
  eyebrow: string;
  /** 두 줄이면 첫 줄은 옅게, 둘째 줄이 핵심 */
  title: readonly string[];
  sub?: string;
};

/**
 * 서브페이지 공통 히어로 (서비스 페이지 기준).
 * 쉐이더 배경 + 왼쪽 아래에 경로 · 제목 · 한 줄 설명 · CTA.
 */
export default function SubHero({ id, eyebrow, title, sub }: Props) {
  const dimFirst = title.length > 1;
  return (
    <section aria-labelledby={id} className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-ink text-paper">
      <ShaderBg />
      <div className="container-x pb-16 pt-40 md:pb-24">
        <Crumb items={[{ label: eyebrow }]} />
        <div id={id} className="mt-6">
          <MaskTitle
            lines={[...title]}
            className="text-display max-w-[20em] font-bold text-balance break-keep"
            lineClass={(i) => (dimFirst && i === 0 ? "text-paper/60" : "")}
          />
        </div>
        {sub && <p className="mt-6 max-w-[34em] text-base leading-[1.7] text-paper/75 text-pretty break-keep md:text-lg md:leading-[1.6]">{sub}</p>}
        <CtaButton watch className="mt-10 w-full md:w-auto" />
      </div>
    </section>
  );
}
