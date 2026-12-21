<!-- 第 11 页（1）：木筷竖直浮在水中；showForces 时从木筷中心画 mg 与 F_浮 -->
<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
const STICK_X = 214;
const STICK_Y = 16;
const STICK_W = 22;
const STICK_H = 196;
const CENTER = { x: STICK_X + STICK_W / 2, y: STICK_Y + STICK_H / 2 };
</script>

<template>
  <svg class="em-qual-svg" viewBox="0 0 460 250" role="img" aria-label="木筷竖直浮在水中">
    <path
      d="M 115 30 L 115 208 Q 115 228 135 228 L 325 228 Q 345 228 345 208 L 345 30"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path d="M 123 124 L 123 207 Q 123 220 136 220 L 324 220 Q 337 220 337 207 L 337 124 Z" fill="var(--c-sky)" opacity="0.22" />
    <path d="M 123 124 L 337 124" stroke="var(--c-sky)" stroke-width="2.5" opacity="0.9" />
    <rect :x="STICK_X" :y="STICK_Y" :width="STICK_W" :height="STICK_H" rx="6" fill="var(--c-accent-2)" opacity="0.9" />
    <text x="250" y="44" font-family="KaTeX_Main" font-size="20" fill="var(--c-text-dim)">木筷</text>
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
