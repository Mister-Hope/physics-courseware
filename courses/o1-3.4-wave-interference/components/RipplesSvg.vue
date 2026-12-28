<!-- 引课页：雨滴落在水面，激起几组圆形涟漪，相互交叠 -->
<template>
  <svg viewBox="0 0 660 240" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="o134-drop" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.45" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
    </defs>
    <g fill="none" stroke="#38bdf8" stroke-width="6" opacity="0.35">
      <circle
        v-for="ring in rings"
        :key="`glow-${ring.key}`"
        :cx="ring.cx"
        :cy="ring.cy"
        :r="ring.r"
        :stroke-dasharray="ring.dash"
        :opacity="ring.opacity * 0.24"
      />
    </g>
    <g fill="none" stroke="var(--c-physics)" stroke-width="1.4">
      <circle v-for="ring in rings" :key="ring.key" :cx="ring.cx" :cy="ring.cy" :r="ring.r" :stroke-dasharray="ring.dash" :opacity="ring.opacity" />
    </g>
    <g v-for="drop in drops" :key="`${drop.x}-${drop.y}`">
      <circle :cx="drop.x" :cy="drop.y" r="13" fill="#60a5fa" opacity="0.14" />
      <circle :cx="drop.x" :cy="drop.y" r="5.5" fill="url(#o134-drop)" stroke="#dbeafe" stroke-width="0.8" />
      <circle :cx="drop.x - 1.8" :cy="drop.y - 1.8" r="1.6" fill="#ffffff" opacity="0.7" />
    </g>
  </svg>
</template>

<script setup lang="ts">
const drops = [
  { x: 200, y: 96 },
  { x: 432, y: 72 },
  { x: 330, y: 176 },
];

const rings = drops.flatMap((drop, i) =>
  [26, 52, 78, 104, 130].map((r, k) => ({
    key: `${i}-${r}`,
    cx: drop.x,
    cy: drop.y,
    r,
    dash: k % 2 === 0 ? "5 7" : "",
    opacity: 0.55 - k * 0.08,
  })),
);
</script>
