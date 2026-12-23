<script setup lang="ts">
// 第 15 页：双星绕共同圆心 O 做同周期圆周运动（示意；m₁ > m₂，所以 r₁ < r₂）。
const O = { x: 224, y: 160 };
const R1 = 51;
const R2 = 153;
const M1 = { x: O.x - R1, y: O.y };
const M2 = { x: O.x + R2, y: O.y };
</script>

<template>
  <svg viewBox="0 0 480 310" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="质量较大的 m₁ 与质量较小的 m₂ 绕共同圆心 O 转动，r₁ 小于 r₂">
    <defs>
      <radialGradient id="bs-warm" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.22" stop-color="var(--c-accent-light)" />
        <stop offset="0.58" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.4" />
      </radialGradient>
      <radialGradient id="bs-blue" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.26" stop-color="var(--c-accent-2)" />
        <stop offset="0.64" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.42" />
      </radialGradient>
      <radialGradient id="bs-core" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </radialGradient>
      <filter id="bs-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="var(--c-velocity)" stroke-width="5" opacity="0.24" filter="url(#bs-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="var(--c-accent)" stroke-width="5" opacity="0.24" filter="url(#bs-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="var(--c-accent)" stroke-width="1.7" stroke-dasharray="3 6" opacity="0.88" />
    <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="var(--c-velocity)" stroke-width="1.7" stroke-dasharray="3 6" opacity="0.86" />
    <line :x1="M1.x" :y1="M1.y" :x2="M2.x" :y2="M2.y" stroke="var(--c-neutral-500)" stroke-width="1.5" stroke-dasharray="2 4" opacity="0.66" />
    <circle :cx="M1.x" :cy="M1.y" r="31" fill="var(--c-accent)" opacity="0.32" filter="url(#bs-glow)" />
    <circle :cx="M2.x" :cy="M2.y" r="23" fill="var(--c-velocity)" opacity="0.34" filter="url(#bs-glow)" />
    <circle :cx="O.x" :cy="O.y" r="8" fill="none" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="2 2" opacity="0.6" />
    <circle :cx="O.x" :cy="O.y" r="3.4" fill="url(#bs-core)" stroke="var(--c-text)" stroke-width="0.8" />
    <text :x="O.x" :y="O.y + 25" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text-dim)" text-anchor="middle">O</text>
    <circle :cx="M1.x" :cy="M1.y" r="19" fill="url(#bs-warm)" stroke="var(--c-accent)" stroke-width="1.5" />
    <circle :cx="M2.x" :cy="M2.y" r="12" fill="url(#bs-blue)" stroke="var(--c-accent-2)" stroke-width="1.3" />
    <ellipse :cx="M1.x - 6" :cy="M1.y - 8" rx="7" ry="3.3" :transform="`rotate(-28 ${M1.x - 6} ${M1.y - 8})`" fill="var(--c-text)" opacity="0.22" />
    <ellipse :cx="M2.x - 4" :cy="M2.y - 5.5" rx="4.4" ry="2.1" :transform="`rotate(-28 ${M2.x - 4} ${M2.y - 5.5})`" fill="var(--c-text)" opacity="0.22" />
    <text :x="M1.x" :y="M1.y - 29" font-family="KaTeX_Math" font-style="italic" font-size="18" font-weight="700" fill="var(--c-accent)" text-anchor="middle" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">
      m<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text :x="M2.x" :y="M2.y - 23" font-family="KaTeX_Math" font-style="italic" font-size="18" font-weight="700" fill="var(--c-accent-2)" text-anchor="middle" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">
      m<tspan dy="4" font-size="11">2</tspan>
    </text>
    <text :x="O.x - R1 / 2" :y="O.y - 14" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-accent)" text-anchor="middle" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">
      r<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text :x="O.x + R2 / 2" :y="O.y - 14" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-velocity)" text-anchor="middle" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">
      r<tspan dy="4" font-size="11">2</tspan>
    </text>
    <text :x="(M1.x + M2.x) / 2" :y="O.y + 32" font-family="KaTeX_Main" font-size="14" fill="var(--c-text-dim)" text-anchor="middle">两星间距 L</text>
  </svg>
</template>
