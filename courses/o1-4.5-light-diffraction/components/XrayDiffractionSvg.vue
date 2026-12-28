<!-- 4.5 光的衍射：X 射线穿过规则晶体原子点阵，在屏上形成对称的衍射斑点（结构示意） -->
<template>
  <svg
    class="xd-svg"
    viewBox="0 0 900 282"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="X 射线穿过规则排列的原子点阵后在屏上形成对称的衍射图样"
  >
    <defs>
      <radialGradient id="xd-atom" cx="35%" cy="30%" r="72%">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.42" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <linearGradient id="xd-screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1e293b" />
        <stop offset="0.5" stop-color="#0b1222" />
        <stop offset="1" stop-color="#172033" />
      </linearGradient>
      <filter id="xd-spot-glow" x="-180%" y="-180%" width="460%" height="460%">
        <feGaussianBlur stdDeviation="4.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g fill="none">
      <line v-for="y in latticeY" :key="'h' + y" x1="302" :y1="y" x2="486" :y2="y" stroke="var(--c-accent-2)" stroke-width="1.4" opacity="0.22" />
      <line v-for="x in latticeX" :key="'v' + x" :x1="x" y1="66" :x2="x" y2="214" stroke="var(--c-accent-2)" stroke-width="1.4" opacity="0.22" />
      <g stroke="#fbbf24" stroke-width="9" opacity="0.11" stroke-linecap="round">
        <line v-for="y in beamY" :key="'ig' + y" x1="24" :y1="y" x2="286" :y2="y" />
      </g>
      <line v-for="y in beamY" :key="'i' + y" x1="24" :y1="y" x2="286" :y2="y" stroke="#f0b95a" stroke-width="3.2" opacity="0.84" />
      <rect x="742" y="28" width="92" height="218" rx="6" fill="url(#xd-screen)" stroke="var(--c-border)" stroke-width="1.4" />
      <rect x="748" y="34" width="80" height="206" rx="4" fill="none" stroke="#60a5fa" stroke-width="1" opacity="0.2" />
      <line v-for="s in spots" :key="'r' + s.x + '-' + s.y" x1="492" y1="140" :x2="s.x" :y2="s.y" stroke="var(--c-accent)" stroke-width="1.8" opacity="0.34" />
    </g>
    <g>
      <circle v-for="a in atoms" :key="'ah' + a.x + '-' + a.y" :cx="a.x" :cy="a.y" r="17" fill="#60a5fa" opacity="0.08" />
      <circle v-for="a in atoms" :key="'a' + a.x + '-' + a.y" :cx="a.x" :cy="a.y" r="10.5" fill="url(#xd-atom)" stroke="#93c5fd" stroke-width="0.8" />
      <circle v-for="a in atoms" :key="'g' + a.x + '-' + a.y" :cx="a.x" :cy="a.y" r="3.2" fill="var(--c-neutral-900)" opacity="0.32" />
    </g>
    <g fill="#fbbf24" filter="url(#xd-spot-glow)">
      <circle v-for="s in spots" :key="'s' + s.x + '-' + s.y" :cx="s.x" :cy="s.y" :r="s.r" :opacity="s.o" />
    </g>
    <g fill="#fff7d6">
      <circle v-for="s in spots" :key="'sc' + s.x + '-' + s.y" :cx="s.x" :cy="s.y" :r="s.r * 0.42" :opacity="s.o * 0.72" />
    </g>
    <g font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="23" font-weight="600">
      <text x="24" y="80" fill="var(--c-accent)">X 射线</text>
      <text x="400" y="258" fill="var(--c-accent-2)" text-anchor="middle">晶体</text>
      <text x="788" y="266" fill="var(--c-text-dim)" text-anchor="middle">屏</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const latticeX = [310, 354, 398, 442, 486];
const latticeY = [70, 106, 142, 178, 214];
const beamY = [98, 127, 156, 185];
const atoms = latticeX.flatMap((x) => latticeY.map((y) => ({ x, y })));
const spots = [
  { x: 788, y: 137, r: 5.2, o: 0.95 },
  { x: 770, y: 108, r: 3.4, o: 0.82 },
  { x: 806, y: 111, r: 4, o: 0.88 },
  { x: 770, y: 166, r: 4, o: 0.88 },
  { x: 806, y: 165, r: 3.4, o: 0.82 },
  { x: 760, y: 84, r: 2.2, o: 0.58 },
  { x: 814, y: 86, r: 2.4, o: 0.62 },
  { x: 814, y: 188, r: 2.4, o: 0.62 },
  { x: 760, y: 190, r: 2.2, o: 0.58 },
  { x: 788, y: 88, r: 2.8, o: 0.72 },
  { x: 788, y: 186, r: 2.8, o: 0.72 },
];
</script>
