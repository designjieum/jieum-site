import type { Metadata } from "next";
import { pageMeta, site } from "@/lib/content";
import { ogImage, pageMetadata, webPageLd } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import Showcase from "@/components/sections/Showcase";
import Testimonials from "@/components/sections/Testimonials";
import Solution from "@/components/sections/Solution";
import Process from "@/components/sections/Process";
import Pricing from "@/components/sections/Pricing";
import HomeFaq from "@/components/sections/HomeFaq";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  image: ogImage("home"),
  imageAlt: pageMeta.ogAlt,
  keywords: pageMeta.keywords,
});

const ld = webPageLd({ path: "/", name: site.title, description: site.description, image: ogImage("home") });

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />
      <Showcase />
      <Testimonials />
      <Pricing />
      <Solution />
      <Process />
      <HomeFaq />
      <FinalCta />
    </main>
  );
}
