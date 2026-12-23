<script setup lang="ts">
/** 3.2 波的描述 · 引课：绳上的一列横波，标出传播方向、质点 P 与它的位移 */
const x0 = 30;
const x1 = 450;
const y0 = 160;
const amp = 46;
const cycles = 2;
const point = (x: number): number => y0 - amp * Math.sin(((x - x0) / (x1 - x0)) * cycles * 2 * Math.PI);
const wavePath = Array.from({ length: 141 }, (_, i) => {
  const x = x0 + ((x1 - x0) * i) / 140;
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${point(x).toFixed(1)}`;
}).join(" ");
const beads = Array.from({ length: 13 }, (_, i) => {
  const x = x0 + 35 * i;
  return { x, y: point(x) };
});
const px = 100;
const py = point(px);
const ribbonFill = `${wavePath} L ${x1} ${y0} L ${x0} ${y0} Z`;
</script>

<template>
  <!-- 引课图：绳波上取若干质点，P 点偏离平衡位置，位移可用纵坐标表示 -->
  <svg viewBox="0 0 480 300" class="wave-intro-svg" role="img" aria-label="绳上的一列横波，质点 P 与它的位移">
    <defs>
      <linearGradient id="o132-intro-rope" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f7d78c" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b6762b" />
      </linearGradient>
      <linearGradient id="o132-intro-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.2" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.015" />
      </linearGradient>
      <radialGradient id="o132-intro-gold" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#fff6d6" />
        <stop offset="0.38" stop-color="#f0b95a" />
        <stop offset="1" stop-color="#9b6424" />
      </radialGradient>
      <radialGradient id="o132-intro-blue" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.38" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
    </defs>
    <line x1="30" y1="160" x2="455" y2="160" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="5 6" opacity="0.35" />
    <path :d="ribbonFill" fill="url(#o132-intro-area)" />
    <path :d="wavePath" fill="none" stroke="#e2a846" stroke-width="11" stroke-linecap="round" opacity="0.1" />
    <path :d="wavePath" fill="none" stroke="url(#o132-intro-rope)" stroke-width="3.8" stroke-linecap="round" />
    <path :d="wavePath" fill="none" stroke="#fff3d1" stroke-width="0.9" stroke-linecap="round" opacity="0.35" transform="translate(0 -1.4)" />
    <circle
      v-for="(b, i) in beads"
      :key="i"
      :cx="b.x"
      :cy="b.y"
      r="4.8"
      :fill="b.x === px ? 'url(#o132-intro-gold)' : 'url(#o132-intro-blue)'"
    />
    <circle :cx="px" :cy="py" r="14" fill="#e2a846" opacity="0.1" />
    <circle :cx="px" :cy="py" r="9" fill="none" stroke="#e2a846" stroke-width="1.4" opacity="0.85" />
    <line :x1="px" :y1="py" :x2="px" y2="160" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7" />
    <text :x="px - 12" :y="py - 12" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-accent)">P</text>
    <CourseArrow :from="{ x: 300, y: 62 }" :to="{ x: 400, y: 62 }" stroke="var(--c-text-dim)" :stroke-width="1.4" :head-size="6" />
    <text x="350" y="48" text-anchor="middle" font-family="KaTeX_Main" font-size="12" fill="var(--c-text-dim)">波的传播方向</text>
    <text x="240" y="286" text-anchor="middle" font-family="KaTeX_Main" font-size="12" fill="var(--c-text-dim)">绳上的一列横波</text>
  </svg>
</template>
