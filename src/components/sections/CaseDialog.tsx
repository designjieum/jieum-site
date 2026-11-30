import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { STREET, type CaseStudy } from "@/lib/content";
import { CtaLink } from "@/components/sections/CtaLink";
import { caseLabel } from "@/lib/case-label";
import { cn } from "@/lib/utils";

interface CaseDialogProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

// 사례 자세히 보기: 고민 → 바꾼 점 → 사장님 한마디 + 전체 페이지 화면
export function CaseDialog({ caseStudy, onClose }: CaseDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (caseStudy && !dialog.open) dialog.showModal();
    if (!caseStudy && dialog.open) dialog.close();
  }, [caseStudy]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="case-dialog-title"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl overflow-hidden border-2 border-ink bg-wall p-0 text-ink backdrop:bg-ink/70"
    >
      {caseStudy && (
        // 버튼 줄은 스크롤 영역 밖 맨 아래에 고정 (모바일: 팝업 아래, 데스크톱: 왼쪽 칸 아래)
        <div className="flex max-h-[calc(100dvh-2rem-4px)] flex-col lg:grid lg:h-[min(80dvh,760px)] lg:grid-cols-[1fr_400px] lg:grid-rows-[1fr_auto]">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents">
            <div className="flex flex-col p-6 sm:p-10 lg:col-start-1 lg:row-start-1 lg:overflow-y-auto lg:overscroll-contain">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] font-semibold text-muted">
                    {caseLabel(caseStudy)}
                  </p>
                  <h3
                    id="case-dialog-title"
                    className="mt-1 text-3xl font-black tracking-[-0.04em] break-keep sm:text-4xl"
                  >
                    {caseStudy.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="닫기"
                  className="-mt-2 -mr-2 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center transition-opacity duration-200 ease-out-expo hover:opacity-60"
                >
                  <X aria-hidden="true" className="size-6" />
                </button>
              </div>

              <dl className="mt-8 space-y-6 border-t-2 border-ink pt-6">
                <div>
                  <dt className="text-[13px] font-semibold text-muted">
                    {caseStudy.isReal
                      ? STREET.realProblemLabel
                      : STREET.exampleProblemLabel}
                  </dt>
                  <dd className="mt-1 text-[17px] leading-[1.7] break-keep text-pretty">
                    {caseStudy.problem}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] font-semibold text-muted">
                    {STREET.solutionLabel}
                  </dt>
                  <dd className="mt-1 text-xl leading-[1.5] font-bold break-keep text-pretty">
                    {caseStudy.solution}
                  </dd>
                </div>
                {caseStudy.review && (
                  <div className="border-t border-unlit pt-6">
                    <dt className="text-[13px] font-semibold text-muted">
                      {STREET.reviewLabel}
                    </dt>
                    <dd className="mt-2">
                      <span
                        aria-hidden="true"
                        className="block text-5xl leading-[0.6] font-black"
                      >
                        “
                      </span>
                      <p className="mt-2 text-lg leading-[1.6] font-semibold break-keep text-pretty">
                        {caseStudy.review.quote}
                      </p>
                      <span className="mt-2 block text-[15px] text-muted">
                        {caseStudy.review.author}
                      </span>
                    </dd>
                  </div>
                )}
              </dl>

              {caseStudy.pcShot ? (
                <PcScroll caseStudy={caseStudy} src={caseStudy.pcShot} />
              ) : (
                caseStudy.video && (
                  <PcVideo caseStudy={caseStudy} video={caseStudy.video} />
                )
              )}
            </div>

            {/* 전체 페이지 화면: 데스크톱은 이 칸 안에서 스크롤 */}
            <div className="border-t-2 border-ink bg-unlit lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:overflow-y-auto lg:overscroll-contain lg:border-t-0 lg:border-l-2">
              <img
                src={caseStudy.image}
                alt={`${caseStudy.name} 홈페이지 전체 화면`}
                width={425}
                className="mx-auto block h-auto w-full max-w-[425px]"
                decoding="async"
              />
            </div>
          </div>

          {/* 늘 보이는 버튼 줄: 모바일은 상담 버튼 아래 사이트 링크, 데스크톱은 나란히 */}
          <div className="flex shrink-0 flex-col items-stretch gap-1 border-t-2 border-ink bg-wall px-4 pt-4 pb-2 sm:flex-row sm:items-center sm:gap-6 sm:px-10 sm:py-5 lg:col-start-1 lg:row-start-2">
            <CtaLink
              className="w-full sm:w-auto"
              label="우리 매장도 상담하기"
            />
            {caseStudy.siteUrl && (
              <SiteLink
                caseStudy={caseStudy}
                className="inline-flex h-11 justify-center sm:h-14"
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

// 실제 사이트로 가는 보조 링크: 상담 버튼보다 한 단계 약하게
function SiteLink({
  caseStudy,
  className,
}: {
  caseStudy: CaseStudy;
  className?: string;
}) {
  return (
    <a
      href={caseStudy.siteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group items-center gap-1.5 text-[15px] font-bold",
        className,
      )}
    >
      <span className="underline-offset-4 group-hover:underline">
        {caseStudy.isReal ? STREET.siteLinkLabel : STREET.exampleSiteLinkLabel}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      <span className="sr-only">(새 창)</span>
    </a>
  );
}

// PC 화면 스크롤 (스크린샷 버전): 영상과 같은 브라우저 창 모양 안에서 전체 스크린샷을 천천히 내림.
// 길이에 맞춰 속도를 정하고, 마우스를 올리면 멈춤. 모션 줄이기 설정이면 움직이지 않고 직접 스크롤
function PcScroll({ caseStudy, src }: { caseStudy: CaseStudy; src: string }) {
  const [duration, setDuration] = useState<number>();
  const host = caseStudy.siteUrl
    ? new URL(caseStudy.siteUrl).hostname
    : undefined;
  return (
    <figure className="mt-10">
      <figcaption className="text-[13px] font-semibold text-muted">
        {STREET.pcVideoLabel}
      </figcaption>
      <div className="mt-2 flex aspect-[3/2] w-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_6px_20px_rgb(0_0_0/0.12)]">
          {/* 상단바: 왼쪽 점 3개, 가운데 주소 */}
          <div
            aria-hidden="true"
            className="relative flex h-7 shrink-0 items-center bg-[#eceeee] px-3"
          >
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            {host && (
              <span className="absolute inset-x-0 mx-auto flex h-[18px] w-[min(58%,22rem)] items-center justify-center gap-1 rounded-[5px] bg-[#f8fafa] text-[11px] text-[#5e6166]">
                <Lock className="size-2.5" strokeWidth={2.5} />
                {host}
              </span>
            )}
          </div>
          {/* 화면 칸: container 높이(100cqh)를 기준으로 끝까지 내림 */}
          <div className="group min-h-0 flex-1 overflow-hidden [container-type:size] motion-reduce:overflow-y-auto">
            <img
              src={src}
              alt={`${caseStudy.name} 홈페이지 PC 화면 전체`}
              width={1200}
              decoding="async"
              onLoad={(e) => {
                const img = e.currentTarget;
                // 화면 높이 대비 페이지 길이만큼 시간을 늘림 (긴 페이지일수록 천천히)
                setDuration(
                  Math.max(16, (img.naturalHeight / img.naturalWidth) * 6),
                );
              }}
              style={
                duration
                  ? ({
                      "--pc-scroll-duration": `${duration}s`,
                    } as CSSProperties)
                  : undefined
              }
              className={cn(
                "block h-auto w-full group-hover:[animation-play-state:paused] motion-reduce:animate-none",
                duration && "animate-pc-scroll",
              )}
            />
          </div>
        </div>
      </div>
    </figure>
  );
}

// PC 화면 스크롤 영상: 소리 없이 반복 재생. 모션 줄이기 설정이면 자동 재생하지 않고 첫 장면 + 재생 버튼만
function PcVideo({
  caseStudy,
  video,
}: {
  caseStudy: CaseStudy;
  video: NonNullable<CaseStudy["video"]>;
}) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <figure className="mt-10">
      <figcaption className="text-[13px] font-semibold text-muted">
        {STREET.pcVideoLabel}
      </figcaption>
      <video
        key={video.src}
        src={video.src}
        poster={video.poster}
        width={1200}
        height={800}
        muted
        loop
        playsInline
        autoPlay={!reduce}
        controls={reduce}
        preload={reduce ? "none" : "auto"}
        aria-label={`${caseStudy.name} 홈페이지 PC 화면을 위에서 아래로 스크롤하는 영상`}
        className="mt-2 block aspect-[3/2] h-auto w-full bg-ink"
      />
    </figure>
  );
}
