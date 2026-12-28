<!-- 2.5 液体 P10：毛细现象——玻璃管中水面上升、塑料笔芯中水面下降，管径越小越明显 -->
<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();
const glassTubes = [
  { cx: 56, r: 20, level: 134 },
  { cx: 110, r: 13, level: 110 },
  { cx: 164, r: 8, level: 88 },
];
const plasticTubes = [
  { cx: 276, r: 20, level: 176 },
  { cx: 330, r: 13, level: 188 },
  { cx: 384, r: 8, level: 200 },
];

const glassPath = (tube: { cx: number; r: number; level: number }): string => {
  const left = tube.cx - tube.r + 1.5;
  const right = tube.cx + tube.r - 1.5;
  return `M ${left} ${tube.level} Q ${tube.cx} ${tube.level + 12} ${right} ${tube.level} L ${right} 246 L ${left} 246 Z`;
};

const plasticPath = (tube: { cx: number; r: number; level: number }): string => {
  const left = tube.cx - tube.r + 1.5;
  const right = tube.cx + tube.r - 1.5;
  return `M ${left} ${tube.level + 8} Q ${tube.cx} ${tube.level - 10} ${right} ${tube.level + 8} L ${right} 246 L ${left} 246 Z`;
};
</script>

<template>
  <svg viewBox="0 0 440 304" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="cap-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.62" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.4" />
      </linearGradient>
      <linearGradient id="cap-bath" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.07" />
      </linearGradient>
      <linearGradient id="cap-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" stop-opacity="0.7" />
        <stop offset="40%" stop-color="#e2e8f0" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#64748b" stop-opacity="0.7" />
      </linearGradient>
    </defs>
    <rect x="14" y="150" width="192" height="96" rx="4" fill="url(#cap-bath)" />
    <rect x="234" y="150" width="192" height="96" rx="4" fill="url(#cap-bath)" />
    <line x1="14" y1="150" x2="206" y2="150" stroke="#93c5fd" stroke-width="2.2" />
    <line x1="234" y1="150" x2="426" y2="150" stroke="#93c5fd" stroke-width="2.2" />
    <g v-for="tube in glassTubes" :key="`g${tube.cx}`">
      <rect :x="tube.cx - tube.r" y="34" :width="tube.r * 2" height="216" :rx="tube.r" fill="rgba(148, 163, 184, 0.06)" />
      <ellipse :cx="tube.cx" cy="35" :rx="tube.r" ry="4" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" />
      <line :x1="tube.cx - tube.r" y1="34" :x2="tube.cx - tube.r" y2="250" stroke="url(#cap-glass)" stroke-width="2.8" />
      <line :x1="tube.cx + tube.r" y1="34" :x2="tube.cx + tube.r" y2="250" stroke="url(#cap-glass)" stroke-width="2.8" />
      <path :d="glassPath(tube)" fill="url(#cap-water)" stroke="var(--c-velocity)" stroke-width="1.4" />
      <path
        :d="`M ${tube.cx - tube.r + 1.5} ${tube.level} Q ${tube.cx} ${tube.level + 12} ${tube.cx + tube.r - 1.5} ${tube.level}`"
        fill="none"
        stroke="#dbeafe"
        stroke-width="2.4"
        stroke-linecap="round"
      />
    </g>
    <g v-for="tube in plasticTubes" :key="`p${tube.cx}`">
      <rect :x="tube.cx - tube.r" y="34" :width="tube.r * 2" height="216" :rx="tube.r" fill="rgba(148, 163, 184, 0.05)" />
      <ellipse :cx="tube.cx" cy="35" :rx="tube.r" ry="4" fill="none" stroke="var(--c-neutral-500)" stroke-width="2" />
      <line :x1="tube.cx - tube.r" y1="34" :x2="tube.cx - tube.r" y2="250" stroke="var(--c-neutral-500)" stroke-width="2.8" />
      <line :x1="tube.cx + tube.r" y1="34" :x2="tube.cx + tube.r" y2="250" stroke="var(--c-neutral-500)" stroke-width="2.8" />
      <path :d="plasticPath(tube)" fill="url(#cap-water)" stroke="var(--c-velocity)" stroke-width="1.4" />
      <path
        :d="`M ${tube.cx - tube.r + 1.5} ${tube.level + 8} Q ${tube.cx} ${tube.level - 10} ${tube.cx + tube.r - 1.5} ${tube.level + 8}`"
        fill="none"
        stroke="#dbeafe"
        stroke-width="2.2"
        stroke-linecap="round"
      />
    </g>
    <g v-if="step >= 1">
      <text x="110" y="274" font-size="14" fill="var(--c-accent)" text-anchor="middle">甲 玻璃管 · 液面升高</text>
    </g>
    <g v-if="step >= 2">
      <text x="330" y="274" font-size="14" fill="var(--c-accent)" text-anchor="middle">乙 塑料笔芯 · 液面降低</text>
    </g>
    <g v-if="step >= 3">
      <rect x="64" y="286" width="312" height="20" rx="10" fill="rgba(226,168,70,0.13)" />
      <text x="220" y="300" font-size="14" fill="var(--c-accent)" text-anchor="middle">管的内径越小，液面上升或下降得越明显</text>
    </g>
  </svg>
</template>
