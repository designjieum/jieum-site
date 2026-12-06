import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

/** 검색엔진과 AI 검색 수집기를 모두 허용한다 (/robots.txt) */
export default function robots(): MetadataRoute.Robots {
  /* 검색엔진 + AI 검색·답변 수집기. 학습용 수집기(GPTBot, ClaudeBot, Google-Extended)도 허용해 AI 답변에 업체가 언급될 기회를 넓힌다 */
  const bots = [
    "Googlebot", "Yeti", "Bingbot", "Daumoa", "Applebot",
    "OAI-SearchBot", "ChatGPT-User", "GPTBot",
    "Claude-SearchBot", "Claude-User", "ClaudeBot",
    "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended",
  ];
  return {
    rules: [...bots.map((userAgent) => ({ userAgent, allow: "/" })), { userAgent: "*", allow: "/" }],
    sitemap: abs("/sitemap.xml"),
    host: abs("/"),
  };
}
