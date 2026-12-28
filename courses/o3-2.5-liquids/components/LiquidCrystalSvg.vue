<!-- 2.5 液体 P14：液晶的三种状态——结晶态、液晶态、液态中棒状分子的排列 -->
<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();
const crystalRods = [
  { x: 16, y: 34 },
  { x: 58, y: 34 },
  { x: 100, y: 34 },
  { x: 16, y: 68 },
  { x: 58, y: 68 },
  { x: 100, y: 68 },
  { x: 16, y: 102 },
  { x: 58, y: 102 },
  { x: 100, y: 102 },
  { x: 16, y: 136 },
  { x: 58, y: 136 },
  { x: 100, y: 136 },
];
const nematicRods = [
  { x: 16, y: 34 },
  { x: 60, y: 28 },
  { x: 96, y: 44 },
  { x: 24, y: 66 },
  { x: 72, y: 62 },
  { x: 100, y: 78 },
  { x: 14, y: 96 },
  { x: 52, y: 102 },
  { x: 88, y: 96 },
  { x: 30, y: 128 },
  { x: 70, y: 124 },
  { x: 102, y: 132 },
];
const liquidRods = [
  { x: 16, y: 36, a: -30 },
  { x: 56, y: 30, a: 44 },
  { x: 90, y: 46, a: 52 },
  { x: 20, y: 64, a: -14 },
  { x: 62, y: 60, a: 58 },
  { x: 90, y: 80, a: -42 },
  { x: 12, y: 94, a: 58 },
  { x: 52, y: 98, a: -50 },
  { x: 88, y: 100, a: 22 },
  { x: 30, y: 126, a: -40 },
  { x: 68, y: 122, a: 56 },
  { x: 94, y: 124, a: 16 },
];
</script>

<template>
  <svg viewBox="0 0 440 252" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="lc-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.14" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.03" />
      </linearGradient>
      <linearGradient id="lc-rod-crystal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff3c4" />
        <stop offset="48%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#92400e" />
      </linearGradient>
      <linearGradient id="lc-rod-nematic" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fef3c7" />
        <stop offset="52%" stop-color="#fbbf24" />
        <stop offset="100%" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="lc-rod-liquid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#92400e" />
      </linearGradient>
    </defs>
    <rect x="6" y="16" width="140" height="146" rx="8" fill="url(#lc-panel)" stroke="rgba(226,168,70,0.35)" stroke-width="1.2" />
    <rect x="152" y="16" width="140" height="146" rx="8" fill="url(#lc-panel)" stroke="rgba(226,168,70,0.35)" stroke-width="1.2" />
    <rect x="298" y="16" width="136" height="146" rx="8" fill="url(#lc-panel)" stroke="rgba(226,168,70,0.35)" stroke-width="1.2" />
    <path
      d="M 16 24 Q 76 19 136 24 M 162 24 Q 222 19 282 24 M 308 24 Q 366 19 424 24"
      fill="none"
      stroke="rgba(255, 255, 255, 0.16)"
      stroke-width="1.2"
      stroke-linecap="round"
    />

    <g fill="url(#lc-rod-crystal)">
      <rect v-for="(rod, index) in crystalRods" :key="`c${index}`" :x="rod.x" :y="rod.y" width="26" height="7" rx="3.5" />
      <rect
        v-for="(rod, index) in crystalRods"
        :key="`ch${index}`"
        :x="rod.x + 4"
        :y="rod.y + 1.5"
        width="16"
        height="1.4"
        rx="0.7"
        fill="rgba(255, 255, 255, 0.36)"
      />
    </g>
    <g v-if="step >= 2" fill="url(#lc-rod-nematic)">
      <rect v-for="(rod, index) in nematicRods" :key="`n${index}`" :x="rod.x + 146" :y="rod.y" width="26" height="7" rx="3.5" />
      <rect
        v-for="(rod, index) in nematicRods"
        :key="`nh${index}`"
        :x="rod.x + 150"
        :y="rod.y + 1.5"
        width="16"
        height="1.4"
        rx="0.7"
        fill="rgba(255, 255, 255, 0.34)"
      />
    </g>
    <g v-if="step >= 3" fill="url(#lc-rod-liquid)">
      <rect
        v-for="(rod, index) in liquidRods"
        :key="`f${index}`"
        :x="rod.x + 298"
        :y="rod.y"
        width="26"
        height="7"
        rx="3.5"
        :transform="`rotate(${rod.a} ${rod.x + 305} ${rod.y + 3.5})`"
      />
    </g>

    <g v-if="step >= 1">
      <text x="76" y="186" font-size="16" fill="var(--c-text)" text-anchor="middle">结晶态</text>
      <text x="76" y="208" font-size="13" fill="var(--c-accent)" text-anchor="middle">重心有序 · 取向有序</text>
      <text x="76" y="228" font-size="12" fill="var(--c-text-dim)" text-anchor="middle">温度较低</text>
    </g>
    <g v-if="step >= 2">
      <text x="222" y="186" font-size="16" fill="var(--c-text)" text-anchor="middle">液晶态</text>
      <text x="222" y="208" font-size="13" fill="var(--c-accent)" text-anchor="middle">重心无序 · 取向较有序</text>
      <text x="222" y="228" font-size="12" fill="var(--c-text-dim)" text-anchor="middle">温度升高，热运动增强</text>
    </g>
    <g v-if="step >= 3">
      <text x="366" y="186" font-size="16" fill="var(--c-text)" text-anchor="middle">液态</text>
      <text x="366" y="208" font-size="13" fill="var(--c-accent)" text-anchor="middle">重心无序 · 取向无序</text>
      <text x="366" y="228" font-size="12" fill="var(--c-text-dim)" text-anchor="middle">温度继续升高</text>
    </g>
  </svg>
</template>
