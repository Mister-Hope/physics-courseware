<!-- 4.1 第 2 页：水中的鱼看水面上的昆虫；光路按 n水=1.33 的真实 Snell 关系计算，点击后显示虚像 -->
<template>
  <svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fv-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#38bdf8" stop-opacity="0.22" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.05" />
      </linearGradient>
    </defs>
    <rect x="0" y="150" width="480" height="170" fill="url(#fv-water)" />
    <line x1="0" y1="150" x2="480" y2="150" stroke="var(--c-accent-2)" stroke-width="1.8" opacity="0.7" />
    <path d="M 28 150 q 18 -7 36 0 t 36 0 M 388 150 q 16 -6 32 0 t 32 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1.6" opacity="0.45" />
    <text x="18" y="34" fill="var(--c-text-dim)" font-size="20">空气</text>
    <text x="18" y="182" fill="var(--c-text-dim)" font-size="20">水</text>
    <g :transform="`translate(${actual.x} ${actual.y})`">
      <ellipse rx="8" ry="5" fill="var(--c-accent)" />
      <ellipse cx="-4" cy="-7" rx="6" ry="3.4" transform="rotate(-28 -4 -7)" fill="var(--c-accent)" opacity="0.8" />
      <ellipse cx="4" cy="-7" rx="6" ry="3.4" transform="rotate(26 4 -7)" fill="var(--c-accent)" opacity="0.8" />
      <line x1="-3" y1="-2" x2="-9" y2="-9" stroke="var(--c-accent)" stroke-width="1.4" />
      <line x1="3" y1="-2" x2="9" y2="-9" stroke="var(--c-accent)" stroke-width="1.4" />
    </g>
    <text :x="actual.x + 16" :y="actual.y + 6" fill="var(--c-accent)" font-size="20">昆虫</text>
    <g :transform="`translate(${fish.x} ${fish.y})`">
      <ellipse rx="25" ry="10" fill="var(--c-physics)" />
      <path d="M -23 0 L -40 -11 L -36 0 L -40 11 Z" fill="var(--c-physics)" />
      <path d="M 5 -6 Q 13 -13 20 -7" fill="none" stroke="var(--c-physics)" stroke-width="2" />
      <circle cx="16" cy="-2" r="2.4" fill="var(--c-surface-solid)" />
    </g>
    <text :x="fish.x + 34" :y="fish.y + 8" fill="var(--c-physics)" font-size="20">鱼</text>
    <g v-if="showAnswer">
      <line :x1="O.x" :y1="O.y" :x2="virtual.x" :y2="virtual.y" stroke="var(--c-text-dim)" stroke-width="2" stroke-dasharray="7 6" />
      <CourseArrow :from="actual" :to="O" stroke="var(--c-accent)" :stroke-width="3" />
      <CourseArrow :from="O" :to="rayEnd" stroke="var(--c-accent-2)" :stroke-width="3" />
      <circle :cx="O.x" :cy="O.y" r="4.2" fill="var(--c-text)" />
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
