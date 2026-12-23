<!-- 第 15 页例题：方格纸上约 100 格的油膜轮廓。 -->
<script setup lang="ts">
const cells: { x: number; y: number }[] = [];
for (let i = 0; i < 20; i += 1) {
  for (let j = 0; j < 20; j += 1) {
    const cx = 38.5 + i * 17;
    const cy = 38.5 + j * 17;
    if ((cx - 200) ** 2 + (cy - 200) ** 2 <= 95 * 95) cells.push({ x: 30 + i * 17, y: 30 + j * 17 });
  }
}
</script>

<template>
  <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <pattern id="eg-minor" width="17" height="17" patternUnits="userSpaceOnUse">
        <path d="M17 0 V17 M0 17 H17" stroke="var(--c-neutral-300)" stroke-opacity="0.36" stroke-width="0.8" />
      </pattern>
      <radialGradient id="eg-film" cx="42%" cy="36%" r="62%">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.24" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.08" />
      </radialGradient>
    </defs>
    <rect x="30" y="30" width="340" height="340" rx="4" fill="#0b223c" stroke="var(--c-neutral-300)" stroke-opacity="0.75" stroke-width="1.6" />
    <rect x="30" y="30" width="340" height="340" rx="4" fill="url(#eg-minor)" />
    <g fill="var(--c-accent)" fill-opacity="0.22">
      <rect v-for="(c, i) in cells" :key="i" :x="c.x" :y="c.y" width="17" height="17" />
    </g>
    <circle cx="200" cy="200" r="95" fill="url(#eg-film)" stroke="var(--c-accent)" stroke-width="2.2" />
    <path d="M126 158 A 95 95 0 0 1 212 110" stroke="#ffffff" stroke-opacity="0.3" stroke-width="3.5" stroke-linecap="round" />
    <rect x="134" y="174" width="132" height="50" rx="10" fill="#0a1b32" fill-opacity="0.82" />
    <text x="200" y="196" fill="var(--c-accent-light)" font-size="18" text-anchor="middle">油膜轮廓</text>
    <text x="200" y="216" fill="var(--c-text-dim)" font-size="14" text-anchor="middle">约 100 格</text>
    <g stroke="var(--c-neutral-300)" stroke-width="1.2">
      <line x1="30" y1="386" x2="47" y2="386" />
      <line x1="30" y1="382" x2="30" y2="390" />
      <line x1="47" y1="382" x2="47" y2="390" />
    </g>
    <text x="56" y="391" fill="var(--c-text-dim)" font-size="16">1 <tspan font-family="KaTeX_Main">cm</tspan></text>
  </svg>
</template>
