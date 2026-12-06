import PhoneScreen from "./PhoneScreen";
import { hero } from "@/lib/content";

type Props = {
  /** 흐를 화면 목록 (기본: 히어로 화면) */
  screens?: readonly string[];
  /** 시작 화면 (screens 안의 순번) */
  offset?: number;
  /** 한 묶음이 지나가는 시간 */
  dur: string;
  delay: string;
  dir: "left" | "right";
  /** 휴대폰 한 대의 폭 (Tailwind 클래스) */
  itemClass?: string;
  eager?: boolean;
};

/**
 * 가로로 흐르는 실제 작업 화면 한 줄.
 * 넓은 화면도 끊김 없이 채우도록 12장 이상 이어 붙이고, 같은 묶음을 한 번 더 붙여 -50%만큼 흘린다.
 * 간격은 gap 대신 오른쪽 여백으로 줘야 -50% 이동이 정확히 한 묶음과 맞는다.
 */
export default function ScreenRow({ screens = hero.screens, offset = 0, dur, delay, dir, itemClass = "w-[clamp(96px,8vw,140px)] pr-6", eager = false }: Props) {
  const base = [...screens.slice(offset), ...screens.slice(0, offset)];
  const half: string[] = [];
  while (half.length < 12) half.push(...base);
  return (
    <div className="row-track" data-dir={dir} style={{ ["--dur" as string]: dur, ["--delay" as string]: delay }}>
      {[...half, ...half].map((src, i) => (
        <div key={i} className={`shrink-0 ${itemClass}`}>
          {/* 같은 화면이 두 번째 묶음에서 반복되므로, 첫 묶음만 바로 불러온다 */}
          <PhoneScreen src={src} variant={i + offset} placeholder={false} eager={eager && i < base.length} />
        </div>
      ))}
    </div>
  );
}
