import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export const dynamic = "force-static";

/** 홈 화면 추가 · 브라우저 정보 (/manifest.webmanifest) */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | ${site.category}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    lang: "ko",
    background_color: "#f3f2ee",
    theme_color: "#060e14",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
