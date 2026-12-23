<!-- 第 8 页：光滑水平面上的楔形斜面体与小球的运动；点击后才标速度方向。 -->
<template>
  <svg viewBox="0 0 600 370" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小球沿光滑斜面下滑，斜面体可在光滑水平面上运动">
    <defs>
      <linearGradient id="wb-face" x1="0" y1="0" x2="0.55" y2="1">
        <stop offset="0" stop-color="#5b9df5" stop-opacity="0.42" />
        <stop offset="0.5" stop-color="#3b82f6" stop-opacity="0.22" />
        <stop offset="1" stop-color="#1e3a8a" stop-opacity="0.16" />
      </linearGradient>
      <radialGradient id="wb-ball" cx="34%" cy="27%" r="78%">
        <stop offset="0" stop-color="#fff4cc" />
        <stop offset="0.38" stop-color="#f2bd58" />
        <stop offset="0.78" stop-color="#b8772c" />
        <stop offset="1" stop-color="#7a4a14" />
      </radialGradient>
    </defs>
    <SurfaceHatch :from="{ x: 24, y: 315 }" :to="{ x: 580, y: 315 }" side="below" />
    <ellipse cx="305" cy="317" rx="248" ry="7" fill="#000" opacity="0.28" />
    <path d="M 70 95 L 540 315 L 70 315 Z" fill="url(#wb-face)" stroke="var(--c-accent-2)" stroke-width="2.6" stroke-linejoin="round" />
    <path d="M 70 101 L 533 315" fill="none" stroke="#bfdbfe" stroke-width="2" opacity="0.16" />
    <path d="M 484 315 A 55 55 0 0 0 489.8 292.2" fill="none" stroke="var(--c-text-dim)" stroke-width="2.2" />
    <text x="499" y="311" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="30">θ</text>
    <text x="155" y="292" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">M</text>
    <circle cx="345" cy="197" r="24" fill="url(#wb-ball)" stroke="var(--c-accent)" stroke-width="2" />
    <ellipse cx="337" cy="188" rx="7.5" ry="4.2" fill="#fff" opacity="0.32" transform="rotate(-30 337 188)" />
    <text x="345" y="207" fill="#141008" font-family="KaTeX_Math" font-style="italic" font-size="28" text-anchor="middle">m</text>

    <g v-if="showVelocity">
      <CourseArrow :from="{ x: 390, y: 229 }" :to="{ x: 495, y: 278 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
      <text x="443" y="224" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">v</text>
      <CourseArrow :from="{ x: 250, y: 262 }" :to="{ x: 115, y: 262 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
      <text x="182" y="245" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">V</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const { showVelocity = false } = defineProps<{ showVelocity?: boolean }>();
</script>
