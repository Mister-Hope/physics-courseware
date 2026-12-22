<script setup lang="ts">
// 第 12 页：低圆轨道 → 转移椭圆 → 高圆轨道（示意，不按真实比例）。
// focus：0 只显示两条圆轨道；1 显示 P 点加速后的椭圆；2 显示 Q 点再次加速。
const { focus = 0 } = defineProps<{ focus?: number }>();

const O = { x: 236, y: 170 };
const R1 = 58;
const R2 = 148;
/** 转移椭圆的中心（地心在它的左焦点）、半长轴、半短轴 */
const CX = O.x + (R2 - R1) / 2;
const A = (R1 + R2) / 2;
const B = Math.sqrt(R1 * R2);
const P = { x: O.x - R1, y: O.y };
const Q = { x: O.x + R2, y: O.y };
</script>

<template>
  <svg viewBox="0 0 500 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="低圆轨道经 P 点加速进入转移椭圆，再在 Q 点加速进入高圆轨道">
    <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="var(--c-neutral-500)" stroke-width="2" stroke-dasharray="7 7" />
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="var(--c-velocity)" stroke-width="2.4" />
    <CelestialEarth :x="O.x" :y="O.y" :r="30" :show-label="false" />
    <g v-if="focus >= 1">
      <ellipse :cx="CX" :cy="O.y" :rx="A" :ry="B" fill="none" stroke="var(--c-accent)" stroke-width="2.8" stroke-dasharray="10 6" />
      <CourseArrow :from="{ x: P.x, y: P.y + 12 }" :to="{ x: P.x, y: P.y + 52 }" stroke="var(--c-accent)" :stroke-width="3" />
      <text :x="P.x - 10" :y="P.y + 46" font-family="KaTeX_Main" font-size="15" fill="var(--c-accent)" text-anchor="end">① 加速</text>
    </g>
    <g v-if="focus >= 2">
      <CourseArrow :from="{ x: Q.x, y: Q.y - 12 }" :to="{ x: Q.x, y: Q.y - 52 }" stroke="var(--c-accent)" :stroke-width="3" />
      <text :x="Q.x + 10" :y="Q.y - 28" font-family="KaTeX_Main" font-size="15" fill="var(--c-accent)" text-anchor="start">② 加速</text>
    </g>
    <circle :cx="P.x" :cy="P.y" r="4" fill="var(--c-accent)" />
    <circle :cx="Q.x" :cy="Q.y" r="4" fill="var(--c-accent)" />
    <text :x="P.x - 12" :y="P.y + 5" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text)" text-anchor="end">P</text>
    <text :x="Q.x + 12" :y="Q.y + 5" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text)" text-anchor="start">Q</text>
    <text :x="O.x - R1 / 2 + 2" :y="O.y - 11" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-velocity)" text-anchor="middle">
      r<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text :x="O.x + R2 / 2 + 2" :y="O.y - 11" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-neutral-500)" text-anchor="middle">
      r<tspan dy="4" font-size="11">2</tspan>
    </text>
  </svg>
</template>
