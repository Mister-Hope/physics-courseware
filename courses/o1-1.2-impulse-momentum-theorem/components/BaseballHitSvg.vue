<!-- 第 6 页：垒球飞向球棒；题干图只给球棒与垒球，点击后才出现 v 与 v' 的方向。 -->
<template>
  <svg viewBox="0 0 480 240" width="480" height="240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="垒球飞向球棒，击打后反向飞回">
    <defs>
      <radialGradient id="bh-ball" cx="32%" cy="26%" r="80%">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.32" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <linearGradient id="bh-bat" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#d6a66a" />
        <stop offset="0.45" stop-color="#f3d5a5" />
        <stop offset="1" stop-color="#8a5a2b" />
      </linearGradient>
      <radialGradient id="bh-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#000" stop-opacity="0.28" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="216" cy="196" rx="74" ry="9" fill="url(#bh-shadow)" />
    <g transform="rotate(-20 390 120)">
      <rect x="378" y="38" width="26" height="96" rx="13" fill="var(--c-neutral-500)" stroke="var(--c-border-glow)" stroke-width="2" />
      <rect x="388" y="128" width="10" height="64" rx="5" fill="var(--c-neutral-700)" />
      <rect x="383" y="188" width="20" height="10" rx="5" fill="var(--c-neutral-600)" />
    </g>
    <g transform="rotate(-20 390 120)">
      <rect x="378" y="38" width="26" height="96" rx="13" fill="url(#bh-bat)" stroke="var(--c-border-glow)" stroke-width="2" />
      <line x1="385" y1="49" x2="385" y2="120" stroke="#fff" stroke-width="2" opacity="0.3" stroke-linecap="round" />
      <line x1="392" y1="45" x2="392" y2="126" stroke="#5b3523" stroke-width="1.5" opacity="0.32" />
    </g>
    <circle cx="216" cy="108" r="29" fill="var(--c-accent-2)" opacity="0.1" />
    <circle cx="216" cy="108" r="27" fill="url(#bh-ball)" stroke="var(--c-border-glow)" stroke-width="1.6" />
    <ellipse cx="205" cy="97" rx="10" ry="6" fill="#fff" opacity="0.35" transform="rotate(-28 205 97)" />
    <path d="M 200 94 Q 214 104 204 122" fill="none" stroke="var(--c-surface-solid)" stroke-width="2" opacity="0.6" />
    <path d="M 226 92 Q 238 104 231 122" fill="none" stroke="var(--c-surface-solid)" stroke-width="2" opacity="0.6" />
    <g v-if="showVelocity">
      <CourseArrow :from="{ x: 62, y: 66 }" :to="{ x: 178, y: 66 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text x="120" y="48" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">v</text>
      <CourseArrow :from="{ x: 182, y: 182 }" :to="{ x: 48, y: 182 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text x="115" y="217" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">v'</text>
    </g>
  </svg>
</template>
<script setup lang="ts">
const { showVelocity = false } = defineProps<{ showVelocity?: boolean }>();
</script>
