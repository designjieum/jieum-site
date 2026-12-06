import type Lenis from "lenis";

/** 앱 전체에서 하나의 Lenis 인스턴스를 공유한다 (메뉴 열림 시 스크롤 잠금 등). */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;
