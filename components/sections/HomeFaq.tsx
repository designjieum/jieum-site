import { ArrowRight, ArrowUpRight } from "lucide-react";
import Faq from "../ui/Faq";
import SmartLink from "../ui/SmartLink";
import { faq, site } from "@/lib/content";

/** 홈: 자주 묻는 질문 (가격 섹션에서 분리) */
export default function HomeFaq() {
  return (
    <section aria-labelledby="home-faq-title" className="section-y bg-paper text-ink">
      <div className="container-x grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="home-faq-title" className="text-title font-bold">
            {faq.title}
          </h2>
          <p className="mt-4 max-w-[18em] text-base leading-[1.7] text-ink/70 text-pretty">{faq.aside}</p>
          <SmartLink
            href={site.talkUrl}
            className="group mt-4 inline-flex min-h-11 items-center gap-1 text-base font-semibold leading-none text-steel-deep transition-colors duration-300 ease-expo hover:text-ink"
          >
            {faq.askLabel}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
          </SmartLink>
        </div>
        <div>
          <Faq items={faq.items.filter((f) => f.home)} />
          <a
            href={faq.all.href}
            className="group mt-6 inline-flex min-h-11 items-center gap-2 text-base font-semibold leading-none text-ink transition-colors duration-300 ease-expo hover:text-steel-deep"
          >
            {faq.all.label}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4 transition-transform duration-300 ease-expo group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
