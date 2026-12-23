<!-- 封面装饰：波源向右运动，前方波前被挤密、后方被拉疏 -->
<template>
  <svg viewBox="0 0 320 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="dp-cover-sun" cx="36%" cy="32%" r="72%">
        <stop offset="0" stop-color="#fff3c4" />
        <stop offset="0.45" stop-color="#f0b95a" />
        <stop offset="1" stop-color="#b6762b" />
      </radialGradient>
      <linearGradient id="dp-cover-arrow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#3b82f6" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="#e2a846" stroke-width="5" opacity="0.46">
      <circle v-for="ring in rings" :key="`glow-${ring.r}`" :cx="ring.cx" cy="96" :r="ring.r" :opacity="ring.opacity * 0.2" />
    </g>
    <g fill="none" stroke="var(--c-accent)" stroke-width="1.5">
      <circle v-for="ring in rings" :key="ring.r" :cx="ring.cx" cy="96" :r="ring.r" :opacity="ring.opacity" />
    </g>
    <circle cx="228" cy="96" r="16" fill="#f0b95a" opacity="0.16" />
    <circle cx="228" cy="96" r="7" fill="url(#dp-cover-sun)" stroke="#fff3c4" stroke-width="0.9" />
    <line x1="248" y1="96" x2="296" y2="96" stroke="url(#dp-cover-arrow)" stroke-width="2.2" stroke-linecap="round" />
    <path d="M 296 96 l -8 -4.5 v 9 z" fill="var(--c-physics)" />
    <text x="272" y="80" text-anchor="middle" font-size="14" font-family="KaTeX_Math" font-style="italic" fill="var(--c-physics)">v</text>
  </svg>
</template>

<script setup lang="ts">
interface Ring {
  cx: number;
  r: number;
  opacity: number;
}

const rings: Ring[] = [0, 1, 2, 3, 4, 5].map((k) => ({
  cx: 150 + k * 14,
  r: 88 - k * 14,
  opacity: 0.7 - k * 0.09,
}));
</script>
