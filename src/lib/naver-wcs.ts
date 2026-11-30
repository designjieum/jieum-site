// 네이버 검색광고 전환추적. 공통 스크립트(wcslog.js)는 index.html · portfolio/index.html 의 </body> 직전에서 불러옴
// 광고 차단 등으로 window.wcs가 없으면 아무것도 하지 않음 (버튼 동작에는 영향 없음)

type WcsConversion = { type: "lead" | "view_content" };

declare global {
  interface Window {
    wcs?: { trans?: (conv: WcsConversion) => void };
  }
}

// 관리자 경로는 통계에서 제외 (공통 스크립트와 같은 기준)
const isAdmin = () => /^\/admin(\/|$)/i.test(window.location.pathname);

function trans(type: WcsConversion["type"]) {
  if (typeof window === "undefined" || isAdmin()) return;
  try {
    if (typeof window.wcs?.trans === "function") window.wcs.trans({ type });
  } catch {
    // 추적 실패가 상담 이동을 막지 않게 무시
  }
}

// 전환 2 · 신청 완료: 상담 버튼(톡톡·전화)을 눌렀을 때. 링크는 새 탭·tel: 이라 현재 페이지가 남아 전송이 끊기지 않음
export const trackLead = () => trans("lead");
