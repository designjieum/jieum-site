import { pricing } from "@/lib/content";

type Plan = (typeof pricing.plans)[number];
type Medal = Plan["medal"];

/**
 * 금 · 은 · 동 메달 색. 디자인 토큰 밖의 색이지만 메달 그림 안에서만 쓴다.
 * [밝은 면, 어두운 면, 테두리]
 */
const METAL: Record<Medal, [string, string, string]> = {
  gold: ["#f2d98a", "#b8892c", "#8a6418"],
  silver: ["#eef1f4", "#a3adb7", "#737e89"],
  bronze: ["#e6b48a", "#a8683a", "#7a4622"],
};

/** 리본 + 메달. 장식용이라 스크린리더는 읽지 않는다 */
function MedalBadge({ medal }: { medal: Medal }) {
  const [light, dark, edge] = METAL[medal];
  const id = `medal-${medal}`;
  return (
    <svg aria-hidden="true" viewBox="0 0 40 52" className="h-[52px] w-10 shrink-0">
      <defs>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      {/* 리본 두 갈래 */}
      <path d="M9 0h9l6 20h-9z" fill="var(--color-steel-deep)" />
      <path d="M31 0h-9l-6 20h9z" fill="var(--color-steel)" />
      {/* 메달 */}
      <circle cx="20" cy="34" r="16" fill={`url(#${id}-face)`} stroke={edge} strokeWidth="1" />
      <circle cx="20" cy="34" r="11.5" fill="none" stroke={edge} strokeOpacity="0.55" strokeWidth="1" />
      {/* 가운데 별 */}
      <path
        d="M20 27.5l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z"
        fill={edge}
        fillOpacity="0.8"
      />
    </svg>
  );
}

/** 가격이 아직 숫자가 아니면 ([확인 필요]) 작은 글씨로 보여준다 */
const isNumber = (s: string) => /^\d[\d,.]*$/.test(s);

/** 가격 카드 3개 (랜딩페이지 · 스탠다드 · 프리미엄) */
export default function PlanCards() {
  return (
    <ul aria-label={pricing.plansLabel} className="grid gap-4 md:gap-6 lg:grid-cols-3">
      {pricing.plans.map((p) => {
        const top = p.medal === "gold";
        return (
          <li
            key={p.name}
            className={`flex flex-col rounded-[8px] p-6 md:p-8 ${top ? "bg-ink text-paper" : "border border-ink/15 bg-paper text-ink"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="pt-2 text-xl font-bold leading-none tracking-[-0.02em]">{p.name}</h3>
              <MedalBadge medal={p.medal} />
            </div>

            <p className="mt-6 flex min-h-[clamp(4.768rem,3.6rem+2.4vw,5.96rem)] items-baseline gap-2">
              {isNumber(p.price) ? (
                <>
                  <span className="font-num text-[clamp(4.768rem,3.6rem+2.4vw,5.96rem)] font-semibold leading-[0.9] tracking-[-0.05em] tabular-nums">
                    {p.price}
                  </span>
                  <span className="text-2xl font-bold leading-none">{p.unit}</span>
                </>
              ) : (
                <span className="self-end text-xl font-bold leading-[1.4]">{p.price}</span>
              )}
            </p>
            <p className={`mt-4 text-sm font-medium leading-[1.5] ${top ? "text-steel" : "text-steel-deep"}`}>{p.vat}</p>

            <dl className={`mt-8 border-t pt-4 ${top ? "border-paper/12" : "border-ink/10"}`}>
              {p.rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[48px_1fr] items-start gap-4 py-2">
                  {/* 라벨은 값 첫 줄 높이(1lh)의 가운데에 맞춘다 */}
                  <dt className="flex h-[1lh] items-center text-base leading-[1.7]">
                    <span className={`text-sm leading-none ${top ? "text-paper/60" : "text-ink/60"}`}>{k}</span>
                  </dt>
                  <dd className={`text-base leading-[1.7] text-pretty break-keep ${k === "구성" ? "font-semibold" : ""}`}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}
