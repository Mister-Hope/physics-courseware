<script setup lang="ts">
// 第 27 页：水平转盘上拴有细绳的物块（俯视）。showForces：画出沿半径指向圆心的合力箭头。
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const O = { x: 210, y: 150 };
const B = { x: 306, y: 95 };
const dx = O.x - B.x;
const dy = O.y - B.y;
const d = Math.hypot(dx, dy);
const target = { x: B.x + (dx / d) * 70, y: B.y + (dy / d) * 70 };
</script>

<template>
  <svg viewBox="0 0 420 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <circle :cx="O.x" :cy="O.y" r="120" fill="color-mix(in srgb, var(--c-text-dim) 7%, transparent)" stroke="var(--c-neutral-500)" stroke-width="1.8" />
    <path d="M 179.4 34.4 A 120 120 0 0 1 266.8 50.6" fill="none" stroke="var(--c-text-dim)" stroke-width="2.3" stroke-linecap="round" />
    <path d="M 274.1 54.3 L 261.4 53.9 L 267.1 45.1 Z" fill="var(--c-text-dim)" />
    <text x="228" y="24" font-family="KaTeX_Main" font-size="16" fill="var(--c-text-dim)" text-anchor="middle">匀速转动</text>
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-velocity)" stroke-width="2" />
    <circle :cx="O.x" :cy="O.y" r="3.6" fill="var(--c-text-dim)" />
    <text :x="O.x - 12" :y="O.y + 22" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text-dim)" text-anchor="end">O</text>
    <rect
      :x="B.x - 12"
      :y="B.y - 12"
      width="24"
      height="24"
      rx="5"
      fill="color-mix(in srgb, var(--c-accent) 28%, transparent)"
      stroke="var(--c-accent)"
      stroke-width="1.8"
    />
    <text
      :x="B.x + 20"
      :y="B.y - 16"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      fill="var(--c-text-dim)"
      text-anchor="start"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <g v-if="showForces">
      <CourseArrow :from="B" :to="target" stroke="var(--c-physics)" :stroke-width="3.3" />
      <text
        :x="target.x - 12"
        :y="target.y - 8"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-physics)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text :x="target.x - 5" :y="target.y - 4" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-physics)" text-anchor="end">
        n
      </text>
    </g>
  </svg>
</template>
