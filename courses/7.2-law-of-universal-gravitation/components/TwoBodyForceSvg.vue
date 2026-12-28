<!-- 任意两个物体的相互吸引（第 7 页）：引力沿两物体连线，与 m1 m2 成正比、与 r^2 成反比 -->
<script setup lang="ts">
/** 两球球心 */
const LEFT = { x: 150, y: 82 };
const RIGHT = { x: 410, y: 82 };
const BODY_R = 34;
/** 两个力箭头在连线中点前后各停一步，避免完全重叠 */
const MEET_LEFT = 274;
const MEET_RIGHT = 286;
</script>

<template>
  <svg
    viewBox="0 0 560 150"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="两个质量分别为 m₁、m₂ 的均匀球体，球心间距离为 r；m₁ 受到指向 m₂ 的引力 F，m₂ 受到指向 m₁ 的反作用力 F′。"
  >
    <defs>
      <radialGradient id="tbf-blue" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-text)" stop-opacity="0.92" />
        <stop offset="0.18" stop-color="var(--c-accent-2)" stop-opacity="0.86" />
        <stop offset="0.68" stop-color="var(--c-accent-2)" stop-opacity="0.42" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.96" />
      </radialGradient>
      <radialGradient id="tbf-gold" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.96" />
        <stop offset="0.22" stop-color="var(--c-accent)" stop-opacity="0.88" />
        <stop offset="0.7" stop-color="var(--c-accent)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.96" />
      </radialGradient>
      <radialGradient id="tbf-code" cx="0.35" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.52" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </radialGradient>
      <filter id="tbf-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <line :x1="LEFT.x" y1="26" :x2="RIGHT.x" y2="26" stroke="var(--c-neutral-300)" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.66" />
    <line :x1="LEFT.x" y1="18" :x2="LEFT.x" y2="34" stroke="var(--c-accent-2)" stroke-width="1.6" opacity="0.7" />
    <line :x1="RIGHT.x" y1="18" :x2="RIGHT.x" y2="34" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.7" />
    <path
      :d="`M ${LEFT.x - 4} 20 L ${LEFT.x} 26 L ${LEFT.x + 4} 20 M ${RIGHT.x - 4} 20 L ${RIGHT.x} 26 L ${RIGHT.x + 4} 20`"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.2"
      opacity="0.6"
    />
    <rect :x="(LEFT.x + RIGHT.x) / 2 - 13" y="1" width="26" height="20" rx="8" fill="var(--c-bg)" opacity="0.9" />
    <text :x="(LEFT.x + RIGHT.x) / 2" y="17" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="20" fill="var(--c-text)">r</text>
    <circle :cx="LEFT.x" :cy="LEFT.y + 3" :r="BODY_R + 2" fill="var(--c-accent-2)" opacity="0.35" filter="url(#tbf-glow)" />
    <circle :cx="RIGHT.x" :cy="RIGHT.y + 3" :r="BODY_R + 2" fill="var(--c-accent)" opacity="0.35" filter="url(#tbf-glow)" />
    <circle :cx="LEFT.x" :cy="LEFT.y" :r="BODY_R" fill="url(#tbf-blue)" stroke="var(--c-accent-2)" stroke-width="2.2" />
    <circle :cx="RIGHT.x" :cy="RIGHT.y" :r="BODY_R" fill="url(#tbf-gold)" stroke="var(--c-accent)" stroke-width="2.2" />
    <path
      :d="`M ${LEFT.x - 24} ${LEFT.y - 23} A 32 32 0 0 1 ${LEFT.x + 6} ${LEFT.y - 31}`"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="2"
      opacity="0.34"
      stroke-linecap="round"
    />
    <path
      :d="`M ${RIGHT.x - 24} ${RIGHT.y - 23} A 32 32 0 0 1 ${RIGHT.x + 6} ${RIGHT.y - 31}`"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="2"
      opacity="0.34"
      stroke-linecap="round"
    />
    <g :transform="`translate(${LEFT.x} ${LEFT.y})`">
      <ellipse cx="-8" cy="-10" rx="8" ry="4" transform="rotate(-28 -8 -10)" fill="var(--c-text)" opacity="0.17" />
      <circle r="4.2" fill="url(#tbf-code)" stroke="var(--c-text)" stroke-width="1" />
    </g>
    <g :transform="`translate(${RIGHT.x} ${RIGHT.y})`">
      <ellipse cx="-8" cy="-10" rx="8" ry="4" transform="rotate(-28 -8 -10)" fill="var(--c-text)" opacity="0.17" />
      <circle r="4.2" fill="url(#tbf-code)" stroke="var(--c-text)" stroke-width="1" />
    </g>
    <CourseArrow :from="LEFT" :to="{ x: MEET_LEFT, y: LEFT.y }" stroke="var(--c-danger)" :stroke-width="3.2" label="F" :label-dx="-4" :label-dy="-22" />
    <CourseArrow :from="RIGHT" :to="{ x: MEET_RIGHT, y: RIGHT.y }" stroke="var(--c-danger)" :stroke-width="3.2" label="F′" :label-dx="4" :label-dy="30" />
    <text :x="LEFT.x" y="134" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text)">
      m
      <tspan dy="6" font-size="16">1</tspan>
    </text>
    <text :x="RIGHT.x" y="134" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text)">
      m
      <tspan dy="6" font-size="16">2</tspan>
    </text>
  </svg>
</template>
