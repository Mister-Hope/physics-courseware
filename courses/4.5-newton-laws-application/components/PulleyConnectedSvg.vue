<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 6 页例题一：天花板下定滑轮，轻绳两端分别挂 m 与 3m 的物块（两块之间留出明显空隙，
       避免学生误以为它们之间有摩擦力）；受力与加速度箭头受 showForces 控制 -->
  <svg viewBox="0 0 400 300" width="100%" style="max-width: 440px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pc-beam" x1="40" y1="21" x2="40" y2="31" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.45" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="pc-hanger" x1="200" y1="26" x2="200" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-200)" />
      </linearGradient>
      <radialGradient id="pc-pulley" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.38" stop-color="var(--c-surface-solid)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <radialGradient id="pc-wheel" cx="0.38" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-300)" />
        <stop offset="0.48" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <linearGradient id="pc-rope-left" x1="166" y1="72" x2="166" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.5" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="pc-rope-right" x1="234" y1="72" x2="234" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.5" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="pc-block-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.58" />
        <stop offset="0.45" stop-color="var(--c-accent)" stop-opacity="0.48" />
        <stop offset="1" stop-color="var(--c-accent-glow)" stop-opacity="0.42" />
      </linearGradient>
      <linearGradient id="pc-block-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.58" />
        <stop offset="0.45" stop-color="var(--c-velocity)" stop-opacity="0.48" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.42" />
      </linearGradient>
    </defs>
    <line x1="40" y1="26" x2="360" y2="26" stroke="url(#pc-beam)" stroke-width="3.4" />
    <line x1="80" y1="26" x2="66" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="136" y1="26" x2="122" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="200" y1="26" x2="186" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="264" y1="26" x2="250" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="320" y1="26" x2="306" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="200" y1="26" x2="200" y2="42" stroke="url(#pc-hanger)" stroke-width="3" />
    <circle cx="200" cy="72" r="34" fill="url(#pc-pulley)" stroke="var(--c-neutral-500)" stroke-width="2.4" />
    <circle cx="200" cy="72" r="23" fill="url(#pc-wheel)" stroke="var(--c-accent)" stroke-width="1.6" stroke-opacity="0.75" />
    <circle cx="200" cy="72" r="6.5" fill="var(--c-accent)" />
    <ellipse cx="193" cy="62" rx="15" ry="4.5" fill="#fff" fill-opacity="0.16" transform="rotate(-28 193 62)" />
    <path d="M 166 72 A 34 34 0 0 1 234 72" fill="none" stroke="var(--c-neutral-200)" stroke-width="2.6" />
    <line x1="166" y1="72" x2="166" y2="200" stroke="url(#pc-rope-left)" stroke-width="2.6" />
    <line x1="234" y1="72" x2="234" y2="180" stroke="url(#pc-rope-right)" stroke-width="2.6" />
    <rect
      x="145"
      y="200"
      width="42"
      height="36"
      rx="4"
      fill="url(#pc-block-gold)"
      stroke="var(--c-accent-light)"
      stroke-width="2.2"
    />
    <rect
      x="213"
      y="180"
      width="42"
      height="36"
      rx="4"
      fill="url(#pc-block-blue)"
      stroke="var(--c-velocity-light)"
      stroke-width="2.2"
    />
    <line x1="151" y1="204" x2="181" y2="204" stroke="#fff" stroke-opacity="0.3" stroke-width="1.5" stroke-linecap="round" />
    <line x1="219" y1="184" x2="249" y2="184" stroke="#fff" stroke-opacity="0.32" stroke-width="1.5" stroke-linecap="round" />
    <text x="166" y="224" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">m</text>
    <text x="234" y="204" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">
      <tspan font-family="KaTeX_Main">3</tspan>
      <tspan>m</tspan>
    </text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 166, y: 218 }" :to="{ x: 166, y: 268 }" stroke="var(--c-force)" :stroke-width="3.4" />
      <text x="174" y="262" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-force)">mg</text>
      <CourseArrow :from="{ x: 166, y: 218 }" :to="{ x: 166, y: 170 }" stroke="var(--c-physics)" :stroke-width="3.4" />
      <text x="174" y="184" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-physics)">
        <tspan>F</tspan>
        <tspan dy="3" font-size="11">T</tspan>
      </text>
      <CourseArrow :from="{ x: 234, y: 198 }" :to="{ x: 234, y: 264 }" stroke="var(--c-force)" :stroke-width="3.4" />
      <text x="242" y="258" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-force)">
        <tspan font-family="KaTeX_Main">3</tspan>
        <tspan>mg</tspan>
      </text>
      <CourseArrow :from="{ x: 234, y: 198 }" :to="{ x: 234, y: 146 }" stroke="var(--c-physics)" :stroke-width="3.4" />
      <text x="242" y="160" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-physics)">
        <tspan>F</tspan>
        <tspan dy="3" font-size="11">T</tspan>
      </text>
      <CourseArrow :from="{ x: 118, y: 252 }" :to="{ x: 118, y: 196 }" stroke="var(--c-velocity)" :stroke-width="3" label="a" :label-dx="-18" :label-dy="4" />
      <CourseArrow :from="{ x: 282, y: 164 }" :to="{ x: 282, y: 220 }" stroke="var(--c-velocity)" :stroke-width="3" label="a" :label-dx="20" :label-dy="4" />
    </g>
  </svg>
</template>
