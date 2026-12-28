<script setup lang="ts">
/**
 * 第 10 页：小锤击打弹性金属片，A 球水平抛出、B 球同时自由下落（教材图 5.3-2）。 点图重放：两球同时落地（竖直方向的运动完全相同）。位置都由真实公式算出： A：x 匀速、y ∝
 * t²；B：y ∝ t（t 就是动画进度）。
 */
import { computed, onBeforeUnmount, ref } from "vue";

const DURATION = 900;
const progress = ref(0);
let frame = 0;
let startedAt = 0;

const play = (): void => {
  cancelAnimationFrame(frame);
  startedAt = performance.now();
  progress.value = 0;
  const tick = (now: number): void => {
    const progressValue = Math.min(1, (now - startedAt) / DURATION);
    progress.value = progressValue;
    if (progressValue < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
};
onBeforeUnmount(() => cancelAnimationFrame(frame));

/** 抛出点高度、地面（球心落地处）与水平射程（viewBox 用户单位） */
const START_Y = 67;
const CONTACT_Y = 251;
const FALL = CONTACT_Y - START_Y;
const A_START = { x: 226, y: START_Y };
const B_START = { x: 132, y: START_Y };
const RANGE = 116;
const ballA = computed(() => ({
  x: A_START.x + RANGE * progress.value,
  y: START_Y + FALL * progress.value ** 2,
}));
const ballB = computed(() => ({ x: B_START.x, y: START_Y + FALL * progress.value }));
/** A 球的完整轨迹（虚线预告） */
const pathD = ((): string => {
  const points = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;

    return { x: A_START.x + RANGE * t, y: START_Y + FALL * t * t };
  });

  return points
    .map((point, i) => `${i === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(" ");
})();
</script>

<template>
  <svg
    viewBox="0 0 440 320"
    width="100%"
    style="max-width: 460px; cursor: pointer"
    xmlns="http://www.w3.org/2000/svg"
    role="button"
    aria-label="点击重放：小锤击打弹性金属片，两球同时落地"
    @click="play"
  >
    <defs>
      <linearGradient id="tbdBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="tbdPost" x1="96" y1="0" x2="110" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="35%" stop-color="var(--c-neutral-300)" />
        <stop offset="70%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="tbdPlate" x1="103" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-accent)" />
        <stop offset="55%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
      <linearGradient id="tbdHammer" x1="158" y1="0" x2="230" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="60%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-accent-light)" />
      </linearGradient>
      <radialGradient id="tbdBallA" cx="34%" cy="30%" r="78%">
        <stop offset="0%" stop-color="#fff4d6" />
        <stop offset="32%" stop-color="var(--c-accent-light)" />
        <stop offset="78%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#9a5b12" />
      </radialGradient>
      <radialGradient id="tbdBallB" cx="34%" cy="30%" r="78%">
        <stop offset="0%" stop-color="#e0f2fe" />
        <stop offset="32%" stop-color="var(--c-velocity-light)" />
        <stop offset="78%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="#1e3a8a" />
      </radialGradient>
      <radialGradient id="tbdHaloA" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.42" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="tbdHaloB" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.42" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- 地面与底座 -->
    <ellipse cx="103" cy="262" rx="40" ry="5" fill="#020617" opacity="0.45" />
    <SurfaceHatch
      :from="{ x: 26, y: 262 }"
      :to="{ x: 414, y: 262 }"
      side="below"
      color="#64748b"
      :line-width="2"
      :thickness="12"
      :gap="20"
    />
    <rect
      x="72"
      y="255"
      width="62"
      height="8"
      rx="4"
      fill="url(#tbdBase)"
      stroke="var(--c-neutral-500)"
      stroke-width="0.9"
    />
    <!-- 支架立柱：金属拉丝高光 -->
    <rect
      x="96"
      y="40"
      width="14"
      height="222"
      rx="6"
      fill="url(#tbdPost)"
      stroke="var(--c-neutral-500)"
      stroke-width="0.8"
    />
    <line
      x1="99.5"
      y1="46"
      x2="99.5"
      y2="252"
      stroke="#ffffff"
      stroke-width="1.6"
      opacity="0.28"
      stroke-linecap="round"
    />
    <!-- 弹性金属片：暖金渐变 + 外发光 + 上沿高光 -->
    <line
      x1="103"
      y1="78"
      x2="240"
      y2="78"
      stroke="var(--c-accent)"
      stroke-width="13"
      stroke-linecap="round"
      opacity="0.16"
    />
    <line
      x1="103"
      y1="78"
      x2="240"
      y2="78"
      stroke="url(#tbdPlate)"
      stroke-width="5.4"
      stroke-linecap="round"
    />
    <line
      x1="110"
      y1="76"
      x2="232"
      y2="76"
      stroke="#fff7d6"
      stroke-width="1.2"
      opacity="0.65"
      stroke-linecap="round"
    />
    <!-- 小锤：握柄转轴 + 金属锤头 -->
    <rect
      x="158"
      y="38"
      width="30"
      height="17"
      rx="5"
      fill="var(--c-neutral-600)"
      stroke="var(--c-neutral-500)"
      stroke-width="0.9"
    />
    <line
      x1="188"
      y1="46"
      x2="226"
      y2="14"
      stroke="url(#tbdHammer)"
      stroke-width="5.4"
      stroke-linecap="round"
    />
    <line
      x1="190"
      y1="44"
      x2="224"
      y2="15"
      stroke="#ffffff"
      stroke-width="1"
      opacity="0.4"
      stroke-linecap="round"
    />
    <circle
      cx="173"
      cy="46.5"
      r="3.6"
      fill="var(--c-accent-light)"
      stroke="var(--c-accent)"
      stroke-width="1"
    />
    <circle
      cx="227"
      cy="13"
      r="4.6"
      fill="var(--c-accent-light)"
      stroke="#fff7d6"
      stroke-width="1"
    />

    <!-- 两球的路径预告 -->
    <path
      :d="pathD"
      fill="none"
      stroke="color-mix(in srgb, var(--c-accent) 62%, transparent)"
      stroke-width="2"
      stroke-dasharray="8 6"
      stroke-linecap="round"
    />
    <line
      :x1="B_START.x"
      :y1="B_START.y"
      :x2="B_START.x"
      :y2="CONTACT_Y"
      stroke="color-mix(in srgb, var(--c-velocity) 62%, transparent)"
      stroke-width="2"
      stroke-dasharray="8 6"
      stroke-linecap="round"
    />
    <!-- 落地标记与柔光 -->
    <circle :cx="A_START.x + RANGE" cy="262" r="17" fill="var(--c-accent)" opacity="0.14" />
    <circle :cx="B_START.x" cy="262" r="15" fill="var(--c-velocity)" opacity="0.12" />
    <line
      :x1="A_START.x + RANGE - 12"
      y1="262"
      :x2="A_START.x + RANGE + 12"
      y2="262"
      stroke="var(--c-accent)"
      stroke-width="2.6"
      stroke-linecap="round"
    />
    <line
      :x1="B_START.x - 12"
      y1="262"
      :x2="B_START.x + 12"
      y2="262"
      stroke="var(--c-velocity)"
      stroke-width="2.6"
      stroke-linecap="round"
    />
    <!-- A 球（暖金，抛出）柔光 + 立体球 -->
    <circle class="tbd-halo" :cx="ballA.x" :cy="ballA.y" r="23" fill="url(#tbdHaloA)" />
    <circle
      :cx="ballA.x"
      :cy="ballA.y"
      r="11"
      fill="url(#tbdBallA)"
      stroke="#f5d08a"
      stroke-width="1.6"
    />
    <ellipse
      :cx="ballA.x - 3.6"
      :cy="ballA.y - 4.4"
      rx="3.4"
      ry="2.2"
      fill="#ffffff"
      opacity="0.72"
    />
    <!-- B 球（蓝色，自由下落）柔光 + 立体球 -->
    <circle class="tbd-halo" :cx="ballB.x" :cy="ballB.y" r="21" fill="url(#tbdHaloB)" />
    <circle
      :cx="ballB.x"
      :cy="ballB.y"
      r="11"
      fill="url(#tbdBallB)"
      stroke="var(--c-velocity-light)"
      stroke-width="1.6"
    />
    <ellipse
      :cx="ballB.x - 3.6"
      :cy="ballB.y - 4.4"
      rx="3.4"
      ry="2.2"
      fill="#ffffff"
      opacity="0.72"
    />
    <!-- 球标（带深色描边，任何位置都可读） -->
    <g
      font-size="18"
      font-weight="700"
      stroke="var(--c-bg-soft)"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      <text :x="ballA.x + 16" :y="ballA.y + 7" fill="var(--c-accent-light)">A</text>
      <text :x="ballB.x - 29" :y="ballB.y + 7" fill="var(--c-velocity-light)">B</text>
    </g>
    <text x="132" y="292" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">
      同时落地
    </text>
  </svg>
</template>

<style scoped>
.tbd-halo {
  animation: tbd-pulse 1.8s ease-in-out infinite alternate;
}

@keyframes tbd-pulse {
  from {
    opacity: 0.55;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tbd-halo {
    animation: none;
  }
}
</style>
