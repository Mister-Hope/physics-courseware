<!-- 第 11 页（1）：木筷竖直浮在水中；showForces 时从木筷中心画 mg 与 F_浮 -->
<script setup lang="ts">
import { useId } from "vue";

const { showForces = false } = defineProps<{ showForces?: boolean }>();
const uid = useId();
const STICK_X = 214;
const STICK_Y = 16;
const STICK_W = 22;
const STICK_H = 196;
const CENTER = { x: STICK_X + STICK_W / 2, y: STICK_Y + STICK_H / 2 };
</script>

<template>
  <svg class="em-qual-svg" viewBox="0 0 460 250" role="img" aria-label="木筷竖直浮在水中">
    <defs>
      <linearGradient :id="`bs23-${uid}-water`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#38bdf8" stop-opacity="0.34" />
        <stop offset="1" stop-color="#0ea5e9" stop-opacity="0.13" />
      </linearGradient>
      <linearGradient :id="`bs23-${uid}-wood`" x1="0" x2="1">
        <stop offset="0" stop-color="#e0b070" />
        <stop offset="0.5" stop-color="#b77b3a" />
        <stop offset="1" stop-color="#875722" />
      </linearGradient>
    </defs>
    <path
      d="M 115 30 L 115 208 Q 115 228 135 228 L 325 228 Q 345 228 345 208 L 345 30"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path d="M 123 124 L 123 207 Q 123 220 136 220 L 324 220 Q 337 220 337 207 L 337 124 Z" :fill="`url(#bs23-${uid}-water)`" />
    <path d="M 132 44 L 132 196" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round" opacity="0.1" />
    <ellipse cx="230" cy="124" rx="106" ry="5" fill="#7dd3fc" opacity="0.18" />
    <path d="M 123 124 L 337 124" stroke="var(--c-sky)" stroke-width="2.5" opacity="0.9" />
    <ellipse :cx="CENTER.x" cy="214" rx="26" ry="4" fill="#000" opacity="0.3" />
    <rect :x="STICK_X" :y="STICK_Y" :width="STICK_W" :height="STICK_H" rx="6" :fill="`url(#bs23-${uid}-wood)`" />
    <rect :x="STICK_X + 3" :y="STICK_Y + 5" width="4" height="STICK_H - 16" rx="2" fill="#fff" opacity="0.26" />
    <path :d="`M ${STICK_X + 13} ${STICK_Y + 20} q 3 34 0 68 q -2 40 1 86`" fill="none" stroke="#7c4a1e" stroke-width="1.2" opacity="0.35" />
    <text x="200" y="44" text-anchor="end" font-family="KaTeX_Main" font-size="20" fill="var(--c-text-dim)">木筷</text>
    <text x="348" y="120" font-family="KaTeX_Main" font-size="20" fill="var(--c-sky)">水面</text>
    <g v-if="showForces">
      <CourseArrow :from="CENTER" :to="{ x: CENTER.x, y: CENTER.y + 72 }" stroke="var(--c-danger)" stroke-width="3" />
      <CourseArrow :from="CENTER" :to="{ x: CENTER.x, y: CENTER.y - 72 }" stroke="var(--c-sky)" stroke-width="3" />
      <text :x="CENTER.x + 12" :y="CENTER.y + 78" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-danger)">mg</text>
      <text :x="CENTER.x + 12" :y="CENTER.y - 66" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-sky)">
        F<tspan font-family="KaTeX_Main" font-size="16" font-style="normal" dy="6">浮</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.em-qual-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
