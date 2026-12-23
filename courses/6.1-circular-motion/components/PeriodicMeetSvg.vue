<script setup lang="ts">
/** 6.1 周期多解：B 从 a 正上方自由下落，A 沿圆轨道运动，回到 a 才能相遇。 */
const { showTurns = false } = defineProps<{ showTurns?: boolean }>();

const O = { x: 246, y: 244 };
const RX = 166;
const RY = 52;
const a = { x: O.x + RX, y: O.y };
const at = (theta: number): { x: number; y: number } => ({
  x: O.x + RX * Math.cos(theta),
  y: O.y + RY * Math.sin(theta),
});
const dirStart = at(0.13);
const dirEnd = at(0.48);
</script>

<template>
  <div class="periodic-meet">
    <svg viewBox="0 0 500 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小球A沿圆形轨道做匀速圆周运动，小球B从a点正上方高h处自由下落">
      <ellipse :cx="O.x" :cy="O.y" :rx="RX" :ry="RY" fill="none" stroke="var(--c-neutral-500)" stroke-width="3" />
      <ellipse :cx="O.x" :cy="O.y" :rx="RX - 10" :ry="RY - 8" fill="none" stroke="color-mix(in srgb, var(--c-text-dim) 28%, transparent)" stroke-width="1.5" />
      <CourseArrow :from="dirStart" :to="dirEnd" stroke="var(--c-accent)" :stroke-width="3" />
      <line :x1="a.x" :y1="78" :x2="a.x" :y2="219" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-dasharray="7 6" />
      <circle :cx="a.x" :cy="78" r="10" fill="var(--c-velocity-light)" />
      <text :x="a.x + 18" :y="76" font-family="KaTeX_Math" font-style="italic" font-size="25" fill="var(--c-velocity-light)">B</text>
      <text :x="a.x + 20" :y="162" font-family="KaTeX_Math" font-style="italic" font-size="25" fill="var(--c-text-dim)">h</text>
      <circle :cx="a.x" :cy="a.y" r="11" fill="var(--c-accent)" />
      <text :x="a.x + 19" :y="a.y - 12" font-family="KaTeX_Main" font-size="24" font-style="italic" fill="var(--c-accent)">a</text>
      <text :x="a.x - 45" :y="a.y + 46" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">A</text>
      <circle :cx="O.x" :cy="O.y" r="4" fill="var(--c-text-dim)" />
      <text :x="O.x - 10" :y="O.y - 12" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text-dim)">O</text>
      <g v-if="showTurns">
        <circle :cx="a.x" :cy="a.y" r="24" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-dasharray="5 5" />
        <circle :cx="a.x" :cy="a.y" r="36" fill="none" stroke="var(--c-accent)" stroke-width="2" stroke-dasharray="5 7" opacity="0.6" />
        <text x="246" y="327" text-anchor="middle" font-family="KaTeX_Main" font-size="23" fill="var(--c-accent)">回到 a：转过 1 圈、2 圈、…、n 圈</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.periodic-meet {
  min-width: 0;
}

.periodic-meet svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
