import {
  ArrowLeft,
  Check,
  CircleAlert,
  MessageSquareQuote,
} from "lucide-react";
import Crumb from "../ui/Crumb";
import CtaButton from "../ui/CtaButton";
import GuideCard from "../ui/GuideCard";
import GuideThumb from "../ui/GuideThumb";
import { guidePage } from "@/lib/content";
import {
  categoryLabel,
  getGuide,
  guides,
  type Guide,
  type GuideBlock,
} from "@/lib/guides";

const date = (d: string) => d.replaceAll("-", ".");

/** 본문 블록 하나 */
function Block({ b }: { b: GuideBlock }) {
  switch (b.type) {
    case "h2":
      return (
        <h2
          id={b.id}
          className="scroll-mt-28 pt-8 text-[clamp(1.375rem,1.15rem+1vw,1.875rem)] font-bold leading-[1.35] tracking-[-0.025em] text-balance break-keep"
        >
          {b.text}
        </h2>
      );
    case "p":
      return (
        <p className="text-[17px] leading-[1.8] text-ink/80 text-pretty break-keep">
          {b.text}
        </p>
      );
    case "list":
      return (
        <ul className="space-y-3">
          {b.items.map((it) => (
            <li
              key={it}
              className="relative pl-5 text-[17px] leading-[1.75] text-ink/80 text-pretty break-keep before:absolute before:left-0 before:top-[0.8em] before:h-[2px] before:w-2 before:bg-steel-deep"
            >
              {it}
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="border-t border-ink/12">
          {b.items.map((it, i) => (
            <li
              key={it.title}
              className="grid grid-cols-[2.5rem_1fr] gap-x-2 border-b border-ink/10 py-6 md:grid-cols-[3.5rem_1fr]"
            >
              <span className="flex h-[1lh] items-center text-lg leading-[1.5]">
                <span className="font-num text-sm font-semibold leading-none text-steel-deep tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <div>
                <h3 className="text-lg font-bold leading-[1.5] tracking-[-0.01em] text-pretty break-keep">
                  {it.title}
                </h3>
                <p className="mt-2 text-base leading-[1.75] text-ink/75 text-pretty break-keep">
                  {it.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table": {
      const wide = b.head.length > 3;
      return (
        <div>
          {wide && (
            <div className="md:hidden">
              <p className="pb-3 text-sm leading-[1.5] text-ink/55">
                {b.caption}
              </p>
              <dl aria-label={b.caption} className="border-t border-ink/20">
                {b.rows.map((r, ri) => (
                  <div key={ri} className="border-b border-ink/10 py-5">
                    <dt className="text-base font-bold leading-[1.5]">
                      {r[0]}
                    </dt>
                    {r.slice(1).map((c, ci) => (
                      <dd
                        key={ci}
                        className="mt-2 grid grid-cols-[6.5rem_1fr] gap-3 text-[15px] leading-[1.6]"
                      >
                        <span className="text-ink/55 break-keep">
                          {b.head[ci + 1]}
                        </span>
                        <span className="text-ink/85 text-pretty break-keep">
                          {c}
                        </span>
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className={`${wide ? "hidden md:block" : ""}`}>
            <table
              className={`w-full border-collapse text-left text-[15px] leading-[1.6]`}
            >
              <caption className="pb-3 text-left text-sm leading-[1.5] text-ink/55">
                {b.caption}
              </caption>
              <thead>
                <tr className="border-y border-ink/20">
                  {b.head.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-3 py-3 font-semibold first:pl-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, ri) => (
                  <tr
                    key={ri}
                    className="border-b border-ink/10 last:border-ink/20"
                  >
                    {r.map((c, ci) =>
                      ci === 0 ? (
                        <th
                          key={ci}
                          scope="row"
                          className="px-3 py-3 pl-0 align-top font-semibold break-keep"
                        >
                          {c}
                        </th>
                      ) : (
                        <td
                          key={ci}
                          className="px-3 py-3 align-top text-ink/80 break-keep"
                        >
                          {c}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
    case "note":
      return (
        <aside className="rounded-[8px] bg-[color-mix(in_oklab,var(--color-paper),var(--color-steel)_16%)] p-6">
          <p className="flex gap-2 text-base font-bold leading-[1.75] text-pretty break-keep">
            <span className="flex h-[1lh] shrink-0 items-center">
              <CircleAlert
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-[18px] text-steel-deep"
              />
            </span>
            {b.title ?? guidePage.noteLabel}
          </p>
          <p className="mt-1 text-base leading-[1.75] text-ink/80 text-pretty break-keep">
            {b.text}
          </p>
        </aside>
      );
    case "check":
      return (
        <div className="rounded-[8px] border border-ink/15 p-6 md:p-8">
          <p className="text-lg font-bold leading-[1.5] text-balance break-keep">
            {b.title}
          </p>
          <ul className="mt-5 space-y-3">
            {b.items.map((it) => (
              <li
                key={it}
                className="flex gap-3 text-base leading-[1.7] text-ink/80 text-pretty break-keep"
              >
                <span className="flex h-[1lh] shrink-0 items-center">
                  <span className="flex size-5 items-center justify-center rounded-[4px] border border-steel-deep/50">
                    <Check
                      aria-hidden="true"
                      strokeWidth={2}
                      className="size-3.5 text-steel-deep"
                    />
                  </span>
                </span>
                {it}
              </li>
            ))}
          </ul>
        </div>
      );
    case "link":
      return (
        <p>
          <a
            href={b.href}
            className="group inline-flex min-h-11 items-center gap-2 border-b border-steel-deep/40 text-base font-semibold leading-[1.5] text-steel-deep transition-colors duration-300 ease-expo hover:border-ink hover:text-ink"
          >
            {guidePage.readAlso} · {b.label}
          </a>
        </p>
      );
  }
}

/* ── 글 머리: 남색 판 위에 경로 · 분류 · 질문 제목 · 작성 정보 ── */
function ArticleHead({ g }: { g: Guide }) {
  return (
    <header className="bg-ink pb-16 pt-32 text-paper md:pb-24 lg:pt-40">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <Crumb
            items={[
              { label: guidePage.eyebrow, href: "/guide/" },
              { label: categoryLabel(g.category) },
            ]}
          />
          <h1 className="mt-8 max-w-[20em] text-[clamp(1.75rem,1.3rem+2vw,3rem)] font-bold leading-[1.25] tracking-[-0.03em] text-balance break-keep">
            {g.title}
          </h1>
          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm leading-none text-paper/60">
            <span>
              {guidePage.author.label}{" "}
              <span className="font-semibold text-paper/85">
                {guidePage.author.name}
              </span>
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-paper/25" />
            <span>
              {guidePage.published}{" "}
              <time dateTime={g.published}>{date(g.published)}</time>
            </span>
            {g.updated !== g.published && (
              <>
                <span aria-hidden="true" className="h-3 w-px bg-paper/25" />
                <span>
                  {guidePage.updated}{" "}
                  <time dateTime={g.updated}>{date(g.updated)}</time>
                </span>
              </>
            )}
          </p>
        </div>
        <GuideThumb guide={g} priority className="w-full lg:col-span-5" />
      </div>
    </header>
  );
}

export default function GuideArticlePage({ slug }: { slug: string }) {
  const g = getGuide(slug)!;
  const toc = g.body.filter(
    (b): b is Extract<GuideBlock, { type: "h2" }> => b.type === "h2",
  );
  const related = g.related
    .map((s) => guides.find((x) => x.slug === s))
    .filter(Boolean) as Guide[];

  return (
    <>
      <ArticleHead g={g} />
      <div className="bg-paper text-ink">
        <div className="container-x">
          <div className="grid gap-12 pb-24 pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-32 lg:pt-24">
            {/* 목차 (데스크톱 고정) */}
            <nav
              aria-label={guidePage.tocLabel}
              className="hidden lg:sticky lg:block lg:top-32 lg:col-span-3 lg:self-start"
            >
              <p className="text-sm font-semibold leading-none text-ink/55">
                {guidePage.tocLabel}
              </p>
              <ol className="mt-4 border-t border-ink/12">
                {toc.map((t) => (
                  <li key={t.id} className="border-b border-ink/10">
                    <a
                      href={`#${t.id}`}
                      className="flex min-h-11 items-center py-2 text-[15px] font-medium leading-[1.5] text-ink/70 text-pretty break-keep transition-colors duration-300 ease-expo hover:text-steel-deep"
                    >
                      {t.text}
                    </a>
                  </li>
                ))}
                <li className="border-b border-ink/10">
                  <a
                    href="#guide-faq"
                    className="flex min-h-11 items-center py-2 text-[15px] font-medium leading-[1.5] text-ink/70 transition-colors duration-300 ease-expo hover:text-steel-deep"
                  >
                    {guidePage.faqTitle}
                  </a>
                </li>
              </ol>
            </nav>

            <article className="min-w-0 max-w-[44em] lg:col-span-8 lg:col-start-5">
              {/* 한 줄 답: AI·검색이 가장 먼저 가져가는 문단 */}
              <section
                aria-label={guidePage.answerLabel}
                className="rounded-[8px] bg-[color-mix(in_oklab,var(--color-paper),var(--color-steel)_14%)] p-6 md:p-8"
              >
                <p className="flex items-center gap-2 text-sm font-semibold leading-none text-steel-deep">
                  <MessageSquareQuote
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="size-4"
                  />
                  {guidePage.answerLabel}
                </p>
                <p className="mt-4 text-[17px] leading-[1.8] text-ink/85 text-pretty break-keep">
                  {g.answer}
                </p>
              </section>

              <div className="mt-12 space-y-6">
                {g.body.map((b, i) => (
                  <Block key={i} b={b} />
                ))}
              </div>

              {/* 이 글의 질문: 펼친 상태로 두어 검색엔진·AI가 그대로 읽게 한다 */}
              <section aria-labelledby="guide-faq" className="mt-20">
                <h2
                  id="guide-faq"
                  className="scroll-mt-28 text-[clamp(1.375rem,1.15rem+1vw,1.875rem)] font-bold leading-[1.35] tracking-[-0.025em]"
                >
                  {guidePage.faqTitle}
                </h2>
                <dl className="mt-6 border-t border-ink/15">
                  {g.faq.map((f) => (
                    <div key={f.q} className="border-b border-ink/10 py-6">
                      <dt className="flex gap-3 text-lg font-bold leading-[1.5] text-pretty break-keep">
                        <span
                          aria-hidden="true"
                          className="font-num text-steel-deep"
                        >
                          Q
                        </span>
                        {f.q}
                      </dt>
                      <dd className="mt-3 pl-7 text-base leading-[1.75] text-ink/75 text-pretty break-keep">
                        {f.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* CTA ② */}
              <div className="mt-16 flex flex-col gap-6 rounded-[12px] bg-ink p-6 text-paper md:p-10 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xl font-bold leading-[1.4] tracking-[-0.02em] text-balance break-keep">
                    {guidePage.ctaTitle}
                  </p>
                  <p className="mt-2 text-base leading-[1.6] text-paper/70">
                    {guidePage.ctaSub}
                  </p>
                </div>
                <CtaButton className="w-full shrink-0 md:w-auto" />
              </div>

              <a
                href="/guide/"
                className="group mt-10 inline-flex min-h-11 items-center gap-2 text-base font-semibold leading-none text-ink/70 transition-colors duration-300 ease-expo hover:text-ink"
              >
                <ArrowLeft
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-4 transition-transform duration-300 ease-expo group-hover:-translate-x-1"
                />
                {guidePage.backToList}
              </a>
            </article>
          </div>
        </div>

        {/* 관련 글 */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-title"
            className="border-t border-ink/10 py-24 lg:py-32"
          >
            <div className="container-x">
              <h2 id="related-title" className="text-title font-bold">
                {guidePage.relatedTitle}
              </h2>
              <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <GuideCard guide={r} headingLevel={3} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
