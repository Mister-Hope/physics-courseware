<!-- 4.3 第 2 页起：阳光下肥皂膜的彩色条纹（厚度不同的薄膜，干涉颜色不同） -->
<template>
  <svg viewBox="0 0 800 290" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="li-soap-clip"><ellipse cx="400" cy="134" rx="292" ry="98" /></clipPath>
      <radialGradient id="li-soap-light" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28" />
        <stop offset="48%" stop-color="#ffffff" stop-opacity="0.04" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.24" />
      </radialGradient>
    </defs>
    <ellipse cx="400" cy="146" rx="280" ry="88" fill="var(--c-accent)" opacity="0.06" />
    <ellipse cx="400" cy="134" rx="292" ry="98" fill="var(--c-surface-solid)" />
    <g clip-path="url(#li-soap-clip)">
      <rect v-for="band in bands" :key="band.i" x="108" :y="band.y" width="584" :height="band.h" :fill="band.color" :opacity="band.opacity" />
      <ellipse cx="400" cy="134" rx="292" ry="98" fill="url(#li-soap-light)" />
      <ellipse cx="292" cy="82" rx="98" ry="23" fill="#ffffff" opacity="0.13" transform="rotate(-12 292 82)" />
    </g>
    <ellipse cx="400" cy="134" rx="292" ry="98" fill="none" stroke="var(--c-text-dim)" stroke-width="3" opacity="0.7" />
    <text x="400" y="278" font-size="28" fill="var(--c-text-dim)" text-anchor="middle">肥皂膜</text>
  </svg>
</template>

<script setup lang="ts">
interface Band {
  i: number;
  y: number;
  h: number;
  color: string;
  opacity: number;
}

const palette = ["#f472b6", "#f87171", "#fb923c", "#fbbf24", "#facc15", "#86efac", "#2dd4bf", "#38bdf8", "#60a5fa", "#818cf8", "#c084fc", "#f472b6"];
const top = 36;
const total = 196;
const bands: Band[] = palette.map((color, i) => ({
  i,
  y: top + (i * total) / palette.length,
  h: total / palette.length + 0.6,
  color,
  opacity: 0.54 + 0.16 * Math.sin((i / (palette.length - 1)) * Math.PI),
}));
</script>
