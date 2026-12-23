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
    <rect
      x="20"
      y="24"
      width="320"
      height="68"
      rx="10"
      fill="var(--c-surface)"
      stroke="var(--c-text-dim)"
      stroke-width="2.2"
    />
    <rect
      :width="gasWidth"
      x="25"
      y="29"
      height="58"
      rx="3"
      fill="var(--c-accent)"
      fill-opacity=".24"
    />
    <rect :x="pistonX" y="24" width="9" height="68" rx="2" fill="var(--c-text-dim)" />
    <line :x1="pistonX + 9" y1="58" x2="392" y2="58" stroke="var(--c-text-dim)" stroke-width="3" />
    <rect x="385" y="48" width="8" height="20" rx="2" fill="var(--c-text-dim)" />
    <text :x="GAS_X + gasWidth / 2" y="65" font-size="12" text-anchor="middle" fill="var(--c-text)">
      气体
    </text>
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
    <rect
      x="20"
      y="26"
      width="196"
      height="64"
      rx="14"
      fill="var(--c-velocity)"
      fill-opacity=".13"
      stroke="var(--c-text-dim)"
      stroke-width="2.4"
    />
    <text x="118" y="66" font-size="12" text-anchor="middle" fill="var(--c-text)">气体</text>
    <line x1="216" y1="58" x2="282" y2="58" stroke="var(--c-text-dim)" stroke-width="2.6" />
    <circle
      :cx="CX"
      :cy="CY"
      :r="R"
      fill="var(--c-surface-solid)"
      stroke="var(--c-text-dim)"
      stroke-width="2.2"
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
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <circle :cx="CX" :cy="CY" r="4" fill="var(--c-velocity)" />
    <text x="20" y="112" font-size="11" fill="var(--c-text-dim)">等容：容器容积不变</text>
  </svg>
</template>
