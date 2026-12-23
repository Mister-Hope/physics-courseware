<!-- 4.1 第 2 页：水中的鱼看水面上的昆虫；光路按 n水=1.33 的真实 Snell 关系计算，点击后显示虚像 -->
<template>
  <svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fv-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#38bdf8" stop-opacity="0.22" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.05" />
      </linearGradient>
      <linearGradient id="fv-water-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bae6fd" stop-opacity="0.18" />
        <stop offset="0.22" stop-color="#38bdf8" stop-opacity="0.02" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.14" />
      </linearGradient>
      <radialGradient id="fv-fish-body" cx="35%" cy="25%" r="80%">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.35" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="fv-insect-body" cx="35%" cy="28%" r="80%">
        <stop offset="0" stop-color="#fff1c2" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#92400e" />
      </radialGradient>
    </defs>
    <rect x="0" y="150" width="480" height="170" fill="url(#fv-water)" />
    <rect x="0" y="150" width="480" height="170" fill="url(#fv-water-sheen)" />
    <ellipse cx="240" cy="305" rx="180" ry="8" fill="#3b82f6" opacity="0.12" />
    <line x1="0" y1="150" x2="480" y2="150" stroke="var(--c-accent-2)" stroke-width="1.8" opacity="0.7" />
    <line x1="0" y1="152.4" x2="480" y2="152.4" stroke="#bae6fd" stroke-width="1" opacity="0.24" />
    <path d="M 28 150 q 18 -7 36 0 t 36 0 M 388 150 q 16 -6 32 0 t 32 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1.6" opacity="0.45" />
    <text x="18" y="34" fill="var(--c-text-dim)" font-size="20">空气</text>
    <text x="18" y="182" fill="var(--c-text-dim)" font-size="20">水</text>
    <g :transform="`translate(${actual.x} ${actual.y})`">
      <ellipse rx="12" ry="9" fill="#e2a846" opacity="0.13" />
      <ellipse rx="8" ry="5" fill="url(#fv-insect-body)" stroke="#fdecc8" stroke-width="0.7" />
      <ellipse cx="-4" cy="-7" rx="6" ry="3.4" transform="rotate(-28 -4 -7)" fill="var(--c-accent)" opacity="0.8" />
      <ellipse cx="4" cy="-7" rx="6" ry="3.4" transform="rotate(26 4 -7)" fill="var(--c-accent)" opacity="0.8" />
      <line x1="-3" y1="-2" x2="-9" y2="-9" stroke="var(--c-accent)" stroke-width="1.4" />
      <line x1="3" y1="-2" x2="9" y2="-9" stroke="var(--c-accent)" stroke-width="1.4" />
    </g>
    <text :x="actual.x + 16" :y="actual.y + 6" fill="var(--c-accent)" font-size="20">昆虫</text>
    <g v-if="showAnswer" opacity="0.5">
      <line :x1="actual.x" :y1="actual.y" :x2="O.x" :y2="O.y" stroke="#e2a846" stroke-width="9" stroke-linecap="round" opacity="0.18" />
      <line :x1="O.x" :y1="O.y" :x2="rayEnd.x" :y2="rayEnd.y" stroke="#60a5fa" stroke-width="9" stroke-linecap="round" opacity="0.2" />
      <circle :cx="O.x" :cy="O.y" r="13" fill="#bae6fd" opacity="0.1" />
    </g>
    <g :transform="`translate(${fish.x} ${fish.y})`">
      <ellipse cx="2" cy="9" rx="29" ry="9" fill="#1d4ed8" opacity="0.14" />
      <ellipse rx="25" ry="10" fill="url(#fv-fish-body)" stroke="#bfdbfe" stroke-width="0.9" />
      <path d="M -23 0 L -40 -11 L -36 0 L -40 11 Z" fill="var(--c-physics)" />
      <path d="M 5 -6 Q 13 -13 20 -7" fill="none" stroke="var(--c-physics)" stroke-width="2" />
      <path d="M 1 3 Q 8 7 14 5" fill="none" stroke="#dbeafe" stroke-width="1.2" opacity="0.5" />
      <circle cx="16" cy="-2" r="3" fill="#0f172a" />
      <circle cx="16.8" cy="-3" r="1" fill="#ffffff" />
    </g>
    <text :x="fish.x + 34" :y="fish.y + 8" fill="var(--c-physics)" font-size="20">鱼</text>
    <g v-if="showAnswer">
      <line :x1="O.x" :y1="O.y" :x2="virtual.x" :y2="virtual.y" stroke="var(--c-text-dim)" stroke-width="2" stroke-dasharray="7 6" />
      <CourseArrow :from="actual" :to="O" stroke="var(--c-accent)" :stroke-width="3" />
      <CourseArrow :from="O" :to="rayEnd" stroke="var(--c-accent-2)" :stroke-width="3" />
      <circle :cx="O.x" :cy="O.y" r="4.8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1" />
      <g :transform="`translate(${virtual.x} ${virtual.y})`" opacity="0.95">
        <ellipse rx="8" ry="5" fill="none" stroke="var(--c-accent-2)" stroke-width="2" stroke-dasharray="3 3" />
        <ellipse
          cx="-4"
          cy="-7"
          rx="6"
          ry="3.4"
          transform="rotate(-28 -4 -7)"
          fill="none"
          stroke="var(--c-accent-2)"
          stroke-width="1.8"
          stroke-dasharray="3 3"
        />
        <ellipse cx="4" cy="-7" rx="6" ry="3.4" transform="rotate(26 4 -7)" fill="none" stroke="var(--c-accent-2)" stroke-width="1.8" stroke-dasharray="3 3" />
      </g>
      <text :x="virtual.x + 16" :y="virtual.y - 2" fill="var(--c-accent-2)" font-size="20">看到的位置</text>
      <text :x="actual.x + 56" :y="actual.y + 28" fill="var(--c-text-dim)" font-size="18">实际位置</text>
      <text :x="O.x - 8" :y="O.y + 23" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="20" text-anchor="end">O</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { showAnswer = false } = defineProps<{ showAnswer?: boolean }>();

const O = { x: 280, y: 150 };
const fish = { x: 220, y: 262 };
const actualY = 82;
const nWater = 1.33;

const geometry = computed(() => {
  const dx = O.x - fish.x;
  const dy = fish.y - O.y;
  const thetaW = Math.atan2(dx, dy);
  const thetaA = Math.asin(Math.min(1, nWater * Math.sin(thetaW)));
  const x = O.x + Math.tan(thetaA) * (O.y - actualY);
  const y = O.y - (x - O.x) / Math.tan(thetaW);
  return {
    actual: { x, y: actualY },
    virtual: { x, y },
  };
});
const actual = computed(() => geometry.value.actual);
const virtual = computed(() => geometry.value.virtual);
const rayEnd = computed(() => ({
  x: O.x + (fish.x - O.x) * 0.82,
  y: O.y + (fish.y - O.y) * 0.82,
}));
</script>
