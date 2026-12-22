<script setup lang="ts">
// 第 15 页：双星绕共同圆心 O 做同周期圆周运动（示意；m₁ > m₂，所以 r₁ < r₂）。
const O = { x: 224, y: 160 };
const R1 = 51;
const R2 = 153;
const M1 = { x: O.x - R1, y: O.y };
const M2 = { x: O.x + R2, y: O.y };
</script>

<template>
  <svg
    viewBox="0 0 480 310"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="质量较大的 m₁ 与质量较小的 m₂ 绕共同圆心 O 转动，r₁ 小于 r₂"
  >
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="var(--c-accent)" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.75" />
    <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="var(--c-velocity)" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.75" />
    <line :x1="M1.x" :y1="M1.y" :x2="M2.x" :y2="M2.y" stroke="var(--c-neutral-500)" stroke-width="1.5" opacity="0.7" />
    <circle :cx="O.x" :cy="O.y" r="3" fill="var(--c-text-dim)" />
    <text :x="O.x" :y="O.y + 23" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text-dim)" text-anchor="middle">O</text>
    <circle :cx="M1.x" :cy="M1.y" r="19" fill="var(--c-accent)" />
    <circle :cx="M2.x" :cy="M2.y" r="12" fill="var(--c-velocity)" />
    <text :x="M1.x" :y="M1.y - 28" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent)" text-anchor="middle">
      m<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text :x="M2.x" :y="M2.y - 22" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-velocity)" text-anchor="middle">
      m<tspan dy="4" font-size="11">2</tspan>
    </text>
    <text :x="O.x - R1 / 2" :y="O.y - 14" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-accent)" text-anchor="middle">
      r<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text :x="O.x + R2 / 2" :y="O.y - 14" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-velocity)" text-anchor="middle">
      r<tspan dy="4" font-size="11">2</tspan>
    </text>
    <text :x="(M1.x + M2.x) / 2" :y="O.y + 30" font-family="KaTeX_Main" font-size="14" fill="var(--c-text-dim)" text-anchor="middle">两星间距 L</text>
  </svg>
</template>
