<!-- 第 2–3 页：分子在不停地运动：速率不同、方向不同 -->
<script setup lang="ts">
interface Particle {
  x: number;
  y: number;
  r: number;
  grad: string;
  color: string;
  arrow?: { from: { x: number; y: number }; to: { x: number; y: number } };
}

const particles: Particle[] = [
  {
    x: 108,
    y: 86,
    r: 15,
    grad: "mm-teal",
    color: "var(--c-physics)",
    arrow: { from: { x: 128, y: 80 }, to: { x: 186, y: 62 } },
  },
  {
    x: 210,
    y: 58,
    r: 10,
    grad: "mm-blue",
    color: "var(--c-accent-2)",
    arrow: { from: { x: 226, y: 62 }, to: { x: 276, y: 96 } },
  },
  {
    x: 300,
    y: 108,
    r: 13,
    grad: "mm-gold",
    color: "var(--c-accent)",
    arrow: { from: { x: 288, y: 118 }, to: { x: 236, y: 140 } },
  },
  {
    x: 178,
    y: 142,
    r: 9,
    grad: "mm-red",
    color: "var(--c-danger)",
    arrow: { from: { x: 166, y: 148 }, to: { x: 112, y: 118 } },
  },
  { x: 258, y: 140, r: 5, grad: "mm-teal", color: "var(--c-physics)" },
  { x: 348, y: 60, r: 5, grad: "mm-blue", color: "var(--c-accent-2)" },
  { x: 66, y: 146, r: 4, grad: "mm-gold", color: "var(--c-accent)" },
];
</script>

<template>
  <svg viewBox="0 0 420 220" width="420" height="220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="mm-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#12243f" />
        <stop offset="100%" stop-color="#081426" />
      </linearGradient>
      <pattern id="mm-dots" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="#94a3b8" fill-opacity="0.16" />
      </pattern>
      <radialGradient id="mm-teal" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="#ccfbf1" />
        <stop offset="55%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#0f766e" />
      </radialGradient>
      <radialGradient id="mm-blue" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="#bfdbfe" />
        <stop offset="55%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient id="mm-gold" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#b87516" />
      </radialGradient>
      <radialGradient id="mm-red" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="#fecaca" />
        <stop offset="55%" stop-color="#f87171" />
        <stop offset="100%" stop-color="#b91c1c" />
      </radialGradient>
    </defs>
    <rect x="18" y="16" width="384" height="168" rx="18" fill="url(#mm-bg)" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="18" y="16" width="384" height="168" rx="18" fill="url(#mm-dots)" />
    <g>
      <path d="M46 58 C 66 42 92 44 112 52" stroke="var(--c-velocity-light)" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="3 4" fill="none" />
      <path d="M222 118 C 236 128 244 128 260 122" stroke="var(--c-accent)" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="3 4" fill="none" />
      <path d="M286 152 C 306 158 320 152 334 136" stroke="var(--c-physics)" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="3 4" fill="none" />
      <path d="M146 66 C 152 56 160 52 172 48" stroke="var(--c-danger)" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="3 4" fill="none" />
    </g>
    <template v-for="p in particles" :key="`${p.x}-${p.y}`">
      <circle :cx="p.x" :cy="p.y" :r="p.r + 10" :fill="p.color" opacity="0.1" />
      <circle :cx="p.x" :cy="p.y" :r="p.r" :fill="`url(#${p.grad})`" />
      <ellipse
        :cx="p.x - p.r * 0.3"
        :cy="p.y - p.r * 0.38"
        :rx="p.r * 0.3"
        :ry="p.r * 0.18"
        fill="#ffffff"
        opacity="0.45"
        :transform="`rotate(-28 ${p.x - p.r * 0.3} ${p.y - p.r * 0.38})`"
      />
    </template>
    <template v-for="p in particles" :key="`arrow-${p.x}-${p.y}`">
      <CourseArrow
        v-if="p.arrow"
        :from="p.arrow.from"
        :to="p.arrow.to"
        :stroke="p.color"
        :stroke-width="2.2"
        :head-size="8"
      />
    </template>
    <text x="210" y="206" fill="var(--c-text-mute)" font-size="11" font-family="sans-serif" text-anchor="middle">分子在不停地做无规则运动</text>
  </svg>
</template>
