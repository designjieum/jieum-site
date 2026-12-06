import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import NaverWcs from "@/components/NaverWcs";
import { pageMeta, site } from "@/lib/content";
import { ogImage, pageMetadata, siteGraph } from "@/lib/seo";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

const home = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  image: ogImage("home"),
  imageAlt: pageMeta.ogAlt,
  keywords: pageMeta.keywords,
});

/** 사이트 공통 메타데이터. 각 페이지는 pageMetadata()로 제목·설명·OG를 덮어쓴다. */
export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.owner, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "business",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  verification: {
    ...(site.verification.google ? { google: site.verification.google } : {}),
    ...(site.verification.naver ? { other: { "naver-site-verification": site.verification.naver } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#060e14",
  colorScheme: "light",
};

/** 모션 허용 + JS 실행 시에만 첫 진입 연출의 시작 상태를 숨긴다 (깜빡임 방지). */
const motionScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');setTimeout(function(){document.documentElement.classList.remove('js-motion')},4000)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }} />
      </head>
      <body>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <MobileCtaBar />
        <Cursor />
        <NaverWcs />
      </body>
    </html>
  );
}
