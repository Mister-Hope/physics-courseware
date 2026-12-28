<!-- 第 4、8 页交互配套：等压活塞（气体体积按 V/2.0 L 缩放）与等容压强计（指针按 p/2.0×10^5 Pa 偏转），读数仍由页面真实公式计算 -->
<script setup lang="ts">
import { computed } from "vue";

const {
  mode = "isobaric",
  volume = 1,
  pressure = 1e5,
} = defineProps<{
  mode?: "isobaric" | "isochoric";
  volume?: number;
  pressure?: number;
}>();

// 图示量程：T 在 150～600 K 之间时，等压线体积为 0.50～2.00 L，等容线压强为 0.50～2.00×10^5 Pa
const V_MAX = 2;
const P_MAX = 2e5;
const GAS_X = 25;
const GAS_MAX_WIDTH = 300;

const gasWidth = computed(() => GAS_MAX_WIDTH * Math.min(1, Math.max(0, volume / V_MAX)));
const pistonX = computed(() => GAS_X + gasWidth.value);

const isoParticles = [
  { x: 40, y: 41, r: 3.1 },
  { x: 72, y: 47, r: 2.5 },
  { x: 104, y: 39, r: 2.3 },
  { x: 136, y: 45, r: 3 },
  { x: 170, y: 40, r: 2.4 },
  { x: 204, y: 46, r: 2.7 },
  { x: 238, y: 40, r: 2.5 },
  { x: 270, y: 45, r: 3.1 },
  { x: 300, y: 41, r: 2.4 },
  { x: 58, y: 75, r: 2.6 },
  { x: 90, y: 80, r: 3 },
  { x: 122, y: 73, r: 2.3 },
  { x: 154, y: 79, r: 2.6 },
  { x: 188, y: 76, r: 3 },
  { x: 220, y: 81, r: 2.3 },
  { x: 252, y: 74, r: 2.8 },
  { x: 286, y: 80, r: 2.5 },
  { x: 312, y: 76, r: 2.2 },
];
const isoVolParticles = [
  { x: 38, y: 39, r: 3 },
  { x: 62, y: 46, r: 2.4 },
  { x: 90, y: 36, r: 2.2 },
  { x: 120, y: 44, r: 2.8 },
  { x: 150, y: 37, r: 2.3 },
  { x: 178, y: 46, r: 2.6 },
  { x: 202, y: 40, r: 2.2 },
  { x: 44, y: 78, r: 2.5 },
  { x: 74, y: 82, r: 2.9 },
  { x: 104, y: 75, r: 2.3 },
  { x: 134, y: 83, r: 2.6 },
  { x: 164, y: 77, r: 2.9 },
  { x: 192, y: 82, r: 2.4 },
  { x: 206, y: 74, r: 2.1 },
];

// 气压计从 150°（左下零位）顺时针扫到 390°（右下满偏）；初始 1.00×10^5 Pa 时指针竖直向上
const CX = 320;
const CY = 58;
const R = 38;
const needleAngle = computed(() => {
  const ratio = Math.min(1, Math.max(0, pressure / P_MAX));
  return 150 + 240 * ratio;
});
const needleEnd = computed(() => {
  const rad = (needleAngle.value * Math.PI) / 180;
  return { x: CX + 26 * Math.cos(rad), y: CY + 26 * Math.sin(rad) };
});
const polar = (deg: number, r: number): { x: number; y: number } => {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
};
const gaugeArc = computed(() => {
  const start = 150;
  const end = needleAngle.value;
  const p0 = polar(start, 27);
  const p1 = polar(end, 27);
  return `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A 27 27 0 ${end - start > 180 ? 1 : 0} 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
});
const ticks = computed(() =>
  [150, 210, 270, 330, 390].map((degrees) => {
    const rad = (degrees * Math.PI) / 180;
    return {
      x1: CX + 29 * Math.cos(rad),
      y1: CY + 29 * Math.sin(rad),
      x2: CX + 35 * Math.cos(rad),
      y2: CY + 35 * Math.sin(rad),
    };
  }),
);
</script>

<template>
  <svg
    v-if="mode === 'isobaric'"
    viewBox="0 0 400 118"
    width="100%"
    role="img"
    aria-label="等压过程示意：活塞可自由移动、外压不变，气体体积随温度变化"
  >
    <defs>
      <linearGradient id="iso-gold-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.32" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.1" />
      </linearGradient>
      <linearGradient id="iso-piston" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="45%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </linearGradient>
      <linearGradient id="iso-rod" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <radialGradient id="iso-mol-gold" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 75%)" />
        <stop offset="48%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.55" />
      </radialGradient>
      <clipPath id="iso-gasclip">
        <rect x="25" y="29" :width="gasWidth" height="58" rx="3" />
      </clipPath>
    </defs>

    <rect
      x="18"
      y="20"
      width="322"
      height="76"
      rx="14"
      fill="rgb(148 163 184 / 5%)"
      stroke="var(--c-text-dim)"
      stroke-width="2.2"
    />
    <path
      d="M32 26 Q175 22 326 26"
      fill="none"
      stroke="rgb(255 255 255 / 14%)"
      stroke-width="1.6"
      stroke-linecap="round"
    />

    <rect :width="gasWidth" x="25" y="29" height="58" rx="3" fill="url(#iso-gold-fill)" />
    <g clip-path="url(#iso-gasclip)">
      <circle
        v-for="(m, i) in isoParticles"
        :key="i"
        :cx="m.x"
        :cy="m.y"
        :r="m.r"
        fill="url(#iso-mol-gold)"
        opacity="0.9"
      />
    </g>
    <text :x="GAS_X + gasWidth / 2" y="66" font-size="12" text-anchor="middle" fill="var(--c-text)">
      气体
    </text>

    <rect :x="pistonX" y="20" width="10" height="76" rx="3" fill="url(#iso-piston)" />
    <rect :x="pistonX + 2" y="26" width="2" height="63" rx="1" fill="rgb(255 255 255 / 24%)" />
    <rect
      :x="pistonX + 10"
      y="55"
      width="Math.max(0, 392 - pistonX - 10)"
      height="6"
      rx="3"
      fill="url(#iso-rod)"
    />
    <rect x="385" y="43" width="8" height="30" rx="3" fill="var(--c-neutral-500)" />
    <rect x="387" y="46" width="2" height="24" rx="1" fill="rgb(255 255 255 / 22%)" />

    <text x="20" y="112" font-size="11" fill="var(--c-text-dim)">
      等压：活塞可自由移动，外压不变
    </text>
  </svg>
  <svg
    v-else
    viewBox="0 0 400 118"
    width="100%"
    role="img"
    aria-label="等容过程示意：容器容积不变，压强计指针随压强变化"
  >
    <defs>
      <linearGradient id="iso-blue-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.26" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.08" />
      </linearGradient>
      <radialGradient id="iso-mol-blue" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 75%)" />
        <stop offset="48%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.55" />
      </radialGradient>
      <radialGradient id="iso-dial" cx="36%" cy="30%" r="78%">
        <stop offset="0%" stop-color="rgb(148 163 184 / 26%)" />
        <stop offset="100%" stop-color="rgb(148 163 184 / 5%)" />
      </radialGradient>
      <clipPath id="iso-boxclip">
        <rect x="20" y="26" width="196" height="64" rx="14" />
      </clipPath>
    </defs>

    <rect
      x="20"
      y="26"
      width="196"
      height="64"
      rx="14"
      fill="url(#iso-blue-fill)"
      stroke="var(--c-text-dim)"
      stroke-width="2.4"
    />
    <g clip-path="url(#iso-boxclip)">
      <circle
        v-for="(m, i) in isoVolParticles"
        :key="i"
        :cx="m.x"
        :cy="m.y"
        :r="m.r"
        fill="url(#iso-mol-blue)"
        opacity="0.9"
      />
    </g>
    <path
      d="M34 32 Q118 28 202 32"
      fill="none"
      stroke="rgb(255 255 255 / 14%)"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <text x="118" y="66" font-size="12" text-anchor="middle" fill="var(--c-text)">气体</text>

    <path
      d="M216 55 L282 55"
      stroke="rgb(148 163 184 / 25%)"
      stroke-width="7"
      stroke-linecap="round"
    />
    <line x1="216" y1="58" x2="282" y2="58" stroke="var(--c-text-dim)" stroke-width="2.6" />
    <line x1="218" y1="56" x2="281" y2="56" stroke="rgb(255 255 255 / 16%)" stroke-width="1" />

    <circle
      :cx="CX"
      :cy="CY"
      :r="R"
      fill="url(#iso-dial)"
      stroke="var(--c-text-dim)"
      stroke-width="2.2"
    />
    <path
      :d="gaugeArc"
      fill="none"
      stroke="var(--c-velocity)"
      stroke-width="3"
      stroke-linecap="round"
      opacity="0.45"
    />
    <line
      v-for="(tick, i) in ticks"
      :key="i"
      :x1="tick.x1"
      :y1="tick.y1"
      :x2="tick.x2"
      :y2="tick.y2"
      stroke="var(--c-text-dim)"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <line
      :x1="CX"
      :y1="CY"
      :x2="needleEnd.x"
      :y2="needleEnd.y"
      stroke="var(--c-velocity)"
      stroke-width="6"
      stroke-linecap="round"
      opacity="0.2"
    />
    <line
      :x1="CX"
      :y1="CY"
      :x2="needleEnd.x"
      :y2="needleEnd.y"
      stroke="var(--c-velocity)"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <circle :cx="CX" :cy="CY" r="4.6" fill="var(--c-velocity)" />
    <circle :cx="CX" :cy="CY" r="1.7" fill="rgb(255 255 255 / 55%)" />
    <text x="20" y="112" font-size="11" fill="var(--c-text-dim)">等容：容器容积不变</text>
  </svg>
</template>
