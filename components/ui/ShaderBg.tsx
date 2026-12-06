"use client";

import { useEffect, useRef } from "react";

/**
 * 매끈한 비단 주름 (서브페이지 히어로 배경).
 * 어두운 남색 위로 비단이 접힌 듯한 넓은 빛의 띠가 아주 천천히 출렁인다. 마우스 쪽 주름이 살짝 밀리며 은은하게 밝아진다.
 * - 라이브러리 없이 WebGL 한 장 (전체 화면 삼각형 + 조각 쉐이더). 모바일은 해상도를 낮춰 그려 가볍게 유지한다.
 * - 화면 밖이거나 탭이 숨겨지면 멈춘다. 모션 줄이기 설정이면 한 장면만 그리고 멈춘다.
 * - WebGL을 못 쓰면 같은 색의 정지 그라데이션(CSS)이 그대로 보인다.
 * 색은 globals.css 토큰(ink · steel-deep · steel)에서 읽는다.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform float uStrength;
uniform vec3 cInk;
uniform vec3 cDeep;
uniform vec3 cSteel;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

// 심플렉스 노이즈 (격자 무늬가 드러나지 않는 부드러운 노이즈, -1~1)
vec3 permute(vec3 x){ return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
// 옥타브마다 회전시켜 한 방향으로 줄 서지 않게 한다
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { v += a * snoise(p); p = r * p * 2.0 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
// 큰 형태만 남기는 두 겹짜리
float soft(vec2 p){
  return snoise(p) * 0.65 + snoise(mat2(0.8, -0.6, 0.6, 0.8) * p * 2.0 + vec2(3.1, 7.4)) * 0.35;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.018; // 아주 느리게: 몇 초 동안 봐야 움직임을 알아챌 정도

  // 마우스 주변: 결이 살짝 끌려오고 은은하게 밝아진다
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float md = exp(-dot(p - m, p - m) * 3.0) * uMouseOn;

  // 빛이 놓일 자리: 오른쪽 위가 중심, 글이 놓이는 왼쪽 아래는 옅게만
  float zone = 0.2 + 0.8 * smoothstep(-0.1, 1.1, uv.x * 0.8 + uv.y * 0.7);

  // 매끈한 비단 주름: 비스듬히 놓인 넓은 빛의 띠가 천천히 출렁인다 (노이즈 없이 사인파만 써서 경계가 매끈하다)
  vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * p;
  float y = q.y * 2.2 + 0.35 * sin(q.x * 1.6 + t * 4.0) + 0.2 * sin(q.x * 3.1 - t * 3.0);
  y += md * 0.25; // 마우스 쪽 주름이 살짝 밀린다
  float wave = 0.5 + 0.5 * sin(y * 3.14159);
  float sheen = pow(clamp(wave, 0.0, 1.0), 6.0); // 주름 꼭대기의 윤기
  float fall = smoothstep(0.1, 1.0, zone);

  vec3 col = cInk;
  col = mix(col, cDeep, wave * 0.3 * fall * uStrength);
  col += cSteel * sheen * 0.14 * fall * uStrength;
  col += cDeep * md * 0.1 * uStrength;

  // 가장자리는 어둡게
  col *= 1.0 - 0.4 * smoothstep(0.5, 1.05, length((uv - vec2(0.62, 0.58)) * vec2(1.0, 1.2)));

  // 움직이는 입자는 쓰지 않는다. 대신 어두운 그라데이션에 계단(색 띠)이 생기지 않도록
  // 눈에 보이지 않는 크기(1/255 이하)의 고정 디더만 더한다 (프레임마다 바뀌지 않아 지글거리지 않음)
  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

/** CSS 색(#rrggbb)을 0~1 RGB로 */
function rgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

type Props = {
  /** 빛의 세기 0~1. 글·정보가 많은 히어로는 낮춘다 */
  strength?: number;
  className?: string;
};

export default function ShaderBg({ strength = 1, className = "" }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl || gl.isContextLost()) return; // CSS 그라데이션이 그대로 보인다

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // 화면 전체를 덮는 삼각형 하나
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uMouseOn = u("uMouseOn");
    const css = getComputedStyle(document.documentElement);
    gl.uniform3fv(u("cInk"), rgb(css.getPropertyValue("--color-ink")));
    gl.uniform3fv(u("cDeep"), rgb(css.getPropertyValue("--color-steel-deep")));
    gl.uniform3fv(u("cSteel"), rgb(css.getPropertyValue("--color-steel")));
    gl.uniform1f(u("uStrength"), strength);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 입자가 뭉개지지 않도록 데스크톱은 화면 해상도로 그리고(최대 1.5배), 모바일은 낮춰 가볍게 한다
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * (fine ? 1 : 0.6);
      el.width = Math.max(1, Math.round(el.clientWidth * scale));
      el.height = Math.max(1, Math.round(el.clientHeight * scale));
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uRes, el.width, el.height);
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw(performance.now());
    });
    ro.observe(el);

    // 마우스: 목표값을 천천히 따라간다
    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6, on: 0, ton: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      mouse.ton = mouse.ty >= 0 && mouse.ty <= 1 ? 1 : 0;
    };
    if (fine && !reduce) window.addEventListener("pointermove", onMove, { passive: true });

    const start = performance.now() - 20_000; // 처음부터 무늬가 무르익은 상태로
    let raf = 0;
    let running = false;
    let shown = false;
    const draw = (now: number) => {
      if (gl.isContextLost()) return;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      mouse.on += (mouse.ton - mouse.on) * 0.03;
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uMouseOn, mouse.on);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!shown) {
        shown = true;
        el.dataset.ready = "true"; // 첫 장면이 그려진 뒤 부드럽게 나타난다
      }
    };
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    draw(performance.now());
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) play();
      else stop();
    });
    io.observe(el);
    const onVis = () => (document.hidden || !visible ? stop() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      // 컨텍스트를 강제로 잃게(loseContext) 하지 않는다: 개발 모드(StrictMode)에서 효과가 두 번 실행될 때
      // 같은 캔버스가 잃어버린 컨텍스트를 다시 받아 아무것도 그리지 못하고 하얗게 남기 때문. 자원만 정리한다.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [strength]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 -z-10 overflow-hidden bg-ink bg-[radial-gradient(80%_70%_at_75%_20%,color-mix(in_oklab,var(--color-steel-deep)_55%,transparent),transparent_70%),radial-gradient(60%_60%_at_15%_80%,color-mix(in_oklab,var(--color-steel-deep)_25%,transparent),transparent_70%)] ${className}`}
    >
      <canvas
        ref={canvas}
        className="block size-full opacity-0 transition-opacity duration-[1200ms] ease-expo data-[ready=true]:opacity-100"
      />
    </div>
  );
}
