<script setup lang="ts">
import { computed } from "vue";

/**
 * 牛顿的高山抛体设想（教材 7.4 开篇）：从高山上水平抛出物体，速度一次比一次大，落地点一次比一次远； 速度足够大时就不再落回地面，成为人造地球卫星。
 *
 * 三条抛物线都是**真实力学算出来的**，不是手画示意：取 GM = 1、地球半径 = 1， 积分 a = −GM·r̂ / r²（四阶龙格–库塔），地面（r ≤ R）为终止条件；7.9 km/s 对应 R 处圆轨道速度 v = 1。 发射点取 r₀ = 1.12
 * R（夸张的“高山”——照真实比例画，近地圆轨道会贴着地面看不清）。
 */
interface Pt {
  x: number;
  y: number;
}

interface Shot {
  speed: number;
  color: string;
  sub: string;
}

interface ShotView {
  speed: number;
  color: string;
  sub: string;
  d: string;
  markX: number;
  markY: number;
  landX: number;
  landY: number;
}

interface State {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const VIEW = { width: 420, height: 360 };
/** 地心在画布上的位置 */
const C = { x: 210, y: 225 };
/** 1 个地球半径 = 96 用户单位 */
const SCALE = 96;
/** 发射点到地心的距离（地球半径为单位） */
const R0 = 1.12;
/** 第一宇宙速度（km/s）：7.9 km/s 对应 R 处的圆轨道速度，用来把 km/s 换算成无量纲速度 */
const V1 = 7.9;

/**
 * 引力加速度 a = −GM·r̂/r²（取 GM = 1、地球半径 = 1）
 *
 * @param x - 位置横坐标
 * @param y - 位置纵坐标
 * @returns 加速度的两个分量
 */
const accAt = (x: number, y: number): [number, number] => {
  const r2 = x * x + y * y;
  const f = -1 / (r2 * Math.sqrt(r2));

  return [f * x, f * y];
};

/**
 * 四阶龙格–库塔推进一步
 *
 * @param s - 当前状态（位置 + 速度）
 * @param dt - 步长
 * @returns 下一步的状态
 */
const rk4Step = (s: State, dt: number): State => {
  const { x, y, vx, vy } = s;
  const [a1x, a1y] = accAt(x, y);
  const k2x = vx + (a1x * dt) / 2;
  const k2y = vy + (a1y * dt) / 2;
  const [a2x, a2y] = accAt(x + (vx * dt) / 2, y + (vy * dt) / 2);
  const k3x = vx + (a2x * dt) / 2;
  const k3y = vy + (a2y * dt) / 2;
  const [a3x, a3y] = accAt(x + (k2x * dt) / 2, y + (k2y * dt) / 2);
  const [a4x, a4y] = accAt(x + k3x * dt, y + k3y * dt);

  return {
    x: x + (dt / 6) * (vx + 2 * k2x + 2 * k3x + (vx + a3x * dt)),
    y: y + (dt / 6) * (vy + 2 * k2y + 2 * k3y + (vy + a3y * dt)),
    vx: vx + (dt / 6) * (a1x + 2 * a2x + 2 * a3x + a4x),
    vy: vy + (dt / 6) * (a1y + 2 * a2y + 2 * a3y + a4y),
  };
};

/**
 * 真实引力场里的轨迹（GM = 1、地球半径 = 1）：RK4 积分到落地为止
 *
 * @param speed - 发射速度（km/s）
 * @param maxStep - 最多积多少步
 * @returns 轨迹点列（无量纲坐标，y 向上）
 */
const integrate = (speed: number, maxStep: number): Pt[] => {
  const dt = 0.002;
  let state: State = { x: 0, y: R0, vx: speed / V1, vy: 0 };
  const points: Pt[] = [{ x: state.x, y: state.y }];

  for (let i = 0; i < maxStep; i += 1) {
    state = rk4Step(state, dt);
    points.push({ x: state.x, y: state.y });

    // 落回地面就停机（前几步还在发射点上，不判）
    if (i > 4 && Math.hypot(state.x, state.y) <= 1) break;
  }

  return points;
};

/**
 * 物理坐标 → 画布坐标
 *
 * @param p - 无量纲物理坐标（y 向上）
 * @returns 画布坐标（y 向下）
 */
const toCanvas = (p: Pt): Pt => ({ x: C.x + p.x * SCALE, y: C.y - p.y * SCALE });

/**
 * 速度标号的摆放：挂在**各自落地点**的正外侧（沿背离地心的方向再推 LABEL_PUSH 个画布单位）。
 *
 * 三条轨迹都从同一点出发、前段几乎重合，按"轨迹 62% 处"放标号会让 5.0 与 6.3 km/s 两个标号贴在一起； 落地点的极角差异（≈25.6° / 45.4° / 98°）是轨迹本身的差异，标号挂在那里天然分开，也不压住轨迹与地球。
 */
const LABEL_PUSH = 26;

/** 三次抛射：速度一次比一次大，落地点一次比一次远 */
const SHOTS: Shot[] = [
  { speed: 5, color: "#f87171", sub: "1" },
  { speed: 6.3, color: "#e2a846", sub: "2" },
  { speed: 7.1, color: "#2dd4bf", sub: "3" },
];

const shots = computed((): ShotView[] =>
  SHOTS.map((shot): ShotView => {
    // 抽样一半的点，path 短一半而肉眼看不出差别
    const raw = integrate(shot.speed, 3000);
    const d = raw
      .filter((_, index) => index % 2 === 0)
      .map((p, index) => {
        const c = toCanvas(p);

        return `${index === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
      })
      .join(" ");
    // 落地点 = 积分最后一点；标号沿"背离地心"的方向外移，三个标号因此天然分开
    const landing = raw.at(-1) ?? { x: 0, y: R0 };
    const landingR = Math.hypot(landing.x, landing.y) || 1;
    const ground = toCanvas(landing);
    const mark = {
      x: ground.x + (landing.x / landingR) * LABEL_PUSH,
      y: ground.y - (landing.y / landingR) * LABEL_PUSH,
    };

    return {
      speed: shot.speed,
      color: shot.color,
      sub: shot.sub,
      d,
      markX: mark.x,
      markY: mark.y,
      landX: ground.x,
      landY: ground.y,
    };
  }),
);

/** 抛射点（山顶）与山体 */
const PEAK = { x: C.x, y: C.y - SCALE * R0 };
const HILL_HALF = 26;
const hillBaseY = C.y - SCALE * Math.sqrt(1 - (HILL_HALF / SCALE) ** 2);
const HILL = `M ${C.x - HILL_HALF} ${hillBaseY.toFixed(1)} L ${PEAK.x} ${PEAK.y.toFixed(1)} L ${C.x + HILL_HALF} ${hillBaseY.toFixed(1)} Z`;

/** 速度足够大时不再落回地面：r₀ 处的圆轨道（半径就是 r₀） */
const ORBIT_R = SCALE * R0;
</script>

<template>
  <svg
    class="nv-svg"
    :viewBox="`0 0 ${VIEW.width} ${VIEW.height}`"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="从高山上水平抛出物体：速度越大落地点越远，速度足够大就不再落回地面"
  >
    <defs>
      <radialGradient id="nv-bg" cx="50%" cy="42%" r="78%">
        <stop offset="0%" stop-color="#122747" />
        <stop offset="52%" stop-color="#0b1830" />
        <stop offset="100%" stop-color="#050b18" />
      </radialGradient>
      <linearGradient id="nv-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.55" />
        <stop offset="55%" stop-color="#1e40af" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.38" />
      </linearGradient>
      <radialGradient id="nv-aura" cx="50%" cy="50%" r="50%">
        <stop offset="58%" stop-color="#3b82f6" stop-opacity="0" />
        <stop offset="80%" stop-color="#3b82f6" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="nv-orbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#93c5fd" />
        <stop offset="48%" stop-color="#3b82f6" />
        <stop offset="100%" stop-color="#22d3ee" />
      </linearGradient>
      <linearGradient id="nv-hill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="48%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <filter id="nv-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect x="1.5" y="1.5" :width="VIEW.width - 3" :height="VIEW.height - 3" rx="24" fill="url(#nv-bg)" />
    <rect x="1.5" y="1.5" :width="VIEW.width - 3" :height="VIEW.height - 3" rx="24" fill="none" stroke="url(#nv-rim)" stroke-width="1.6" />

    <!-- 深空星点：只在轨道外侧轻轻闪烁 -->
    <g class="nv-stars" fill="#dbeafe">
      <circle cx="34" cy="42" r="1.4" opacity="0.62" />
      <circle cx="78" cy="82" r="1" opacity="0.48" />
      <circle cx="122" cy="34" r="1.2" opacity="0.58" />
      <circle cx="174" cy="62" r="1" opacity="0.4" />
      <circle cx="274" cy="34" r="1.3" opacity="0.64" />
      <circle cx="322" cy="74" r="1.1" opacity="0.48" />
      <circle cx="378" cy="44" r="1.5" opacity="0.7" />
      <circle cx="396" cy="140" r="1.1" opacity="0.46" />
      <circle cx="384" cy="226" r="1.3" opacity="0.58" />
      <circle cx="366" cy="306" r="1.2" opacity="0.46" />
      <circle cx="318" cy="336" r="1" opacity="0.38" />
      <circle cx="54" cy="312" r="1.3" opacity="0.52" />
      <circle cx="32" cy="206" r="1" opacity="0.42" />
      <circle cx="28" cy="128" r="1.1" opacity="0.5" />
      <circle cx="228" cy="28" r="0.9" opacity="0.45" />
    </g>

    <!-- 地球的大气辉光与引力束缚区域的气氛 -->
    <circle :cx="C.x" :cy="C.y" :r="SCALE * 1.58" fill="url(#nv-aura)" />
    <circle :cx="C.x" :cy="C.y" :r="ORBIT_R + 8" fill="none" stroke="#3b82f6" stroke-width="1" opacity="0.16" />

    <CelestialEarth :x="C.x" :y="C.y" :r="SCALE" label="地球" :label-size="17" />

    <!-- 高山与抛射点：山顶的一点暖光强调“从这里水平抛出” -->
    <path :d="HILL" fill="url(#nv-hill)" stroke="#cbd5e1" stroke-width="1.5" stroke-linejoin="round" />
    <path :d="`M ${PEAK.x} ${PEAK.y} L ${C.x + 9} ${hillBaseY - 1}`" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.38" />
    <circle class="nv-ping" :cx="PEAK.x" :cy="PEAK.y" r="9" fill="none" stroke="#fcd34d" stroke-width="1.4" />
    <circle :cx="PEAK.x" :cy="PEAK.y" r="4.4" fill="#fde68a" stroke="#b45309" stroke-width="1.2" />
    <text
      :x="PEAK.x - 25"
      :y="PEAK.y - 10"
      text-anchor="end"
      font-size="15"
      font-weight="600"
      fill="#cbd5e1"
      stroke="#081226"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      高山
    </text>

    <!-- 速度足够大：贴着 r₀ 的圆轨道，流光沿轨道行进 -->
    <circle :cx="C.x" :cy="C.y" :r="ORBIT_R" fill="none" stroke="#60a5fa" stroke-width="8" opacity="0.15" />
    <circle :cx="C.x" :cy="C.y" :r="ORBIT_R" fill="none" stroke="url(#nv-orbit)" stroke-width="2.7" />
    <circle
      class="nv-orbit-flow"
      :cx="C.x"
      :cy="C.y"
      :r="ORBIT_R"
      fill="none"
      stroke="#e0f2fe"
      stroke-width="2.3"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="13 87"
    />

    <!-- 三条真实 RK4 轨迹：柔光底 + 清晰主线 + 流动的亮滴 -->
    <g v-for="(shot, i) in shots" :key="`trail-${shot.sub}`">
      <path :d="shot.d" fill="none" :stroke="shot.color" stroke-width="7.5" opacity="0.16" />
      <path :d="shot.d" fill="none" :stroke="shot.color" stroke-width="2.6" stroke-linecap="round" filter="url(#nv-glow)" />
      <path
        class="nv-trail-flow"
        :d="shot.d"
        fill="none"
        stroke="#ffffff"
        stroke-width="2.2"
        stroke-linecap="round"
        pathLength="100"
        stroke-dasharray="8 92"
        :style="{ animationDelay: `${-i * 0.9}s` }"
      />
      <!-- 落地点 -->
      <circle :cx="shot.landX" :cy="shot.landY" r="7" :stroke="shot.color" stroke-width="1.5" fill="#081226" />
      <circle :cx="shot.landX" :cy="shot.landY" r="2.8" :fill="shot.color" />
      <text
        :x="shot.markX"
        :y="shot.markY"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="19"
        font-weight="600"
        :fill="shot.color"
        stroke="#071120"
        stroke-width="5"
        paint-order="stroke"
        stroke-linejoin="round"
      >
        v
        <tspan font-family="KaTeX_Main" font-size="12.5" dy="4">{{ shot.sub }}</tspan>
      </text>
    </g>

    <!-- 圆轨道的定性标注 -->
    <g>
      <rect x="22" y="136" width="114" height="25" rx="12.5" fill="#0b1b36" fill-opacity="0.92" stroke="#60a5fa" stroke-opacity="0.55" />
      <circle cx="35" cy="148.5" r="3" fill="#60a5fa" />
      <text x="85" y="153.6" text-anchor="middle" font-size="15.5" font-weight="600" fill="#93c5fd">不再落回地面</text>
    </g>
  </svg>
</template>

<style scoped>
.nv-svg {
  display: block;
  width: 100%;
  height: auto;
}

.nv-stars circle {
  animation: nv-twinkle 3.8s ease-in-out infinite;
}

.nv-stars circle:nth-child(3n) {
  animation-duration: 4.6s;
  animation-delay: -1.3s;
}

.nv-stars circle:nth-child(3n + 1) {
  animation-duration: 3.2s;
  animation-delay: -2.5s;
}

.nv-orbit-flow {
  animation: nv-orbit-flow 7.2s linear infinite;
}

.nv-trail-flow {
  opacity: 0.86;
  animation: nv-trail-flow 3.4s linear infinite;
}

.nv-ping {
  transform-origin: center;
  transform-box: fill-box;
  animation: nv-ping 2.4s ease-out infinite;
}

@keyframes nv-twinkle {
  0%,
  100% {
    opacity: 0.25;
  }

  50% {
    opacity: 0.85;
  }
}

@keyframes nv-orbit-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -100;
  }
}

@keyframes nv-trail-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -100;
  }
}

@keyframes nv-ping {
  0% {
    opacity: 0.85;
    transform: scale(0.7);
  }

  100% {
    opacity: 0;
    transform: scale(2.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nv-stars circle,
  .nv-orbit-flow,
  .nv-trail-flow,
  .nv-ping {
    animation: none;
  }

  .nv-ping {
    opacity: 0;
  }
}
</style>
