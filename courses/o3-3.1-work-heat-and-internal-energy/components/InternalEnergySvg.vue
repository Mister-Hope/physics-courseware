<script setup lang="ts">
// 3.1 P3：物体的内能=所有分子热运动的动能+分子间相互作用的势能。step 1 显示速度与动能，step 2 显示分子间作用与势能。
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

interface Molecule {
  x: number;
  y: number;
  angle: number;
}
const molecules: Molecule[] = [
  { x: 90, y: 110, angle: -35 },
  { x: 160, y: 95, angle: 20 },
  { x: 238, y: 112, angle: 150 },
  { x: 320, y: 92, angle: -150 },
  { x: 378, y: 154, angle: 120 },
  { x: 100, y: 180, angle: 35 },
  { x: 178, y: 164, angle: 170 },
  { x: 254, y: 188, angle: -35 },
  { x: 330, y: 184, angle: 100 },
  { x: 390, y: 204, angle: -60 },
];
const pairs = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [1, 6],
  [2, 7],
  [4, 9],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
];
const springPath = (indices: number[]): string => {
  const a = molecules[indices[0]];
  const b = molecules[indices[1]];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const start = 12;
  const end = len - 12;
  const span = end - start;
  const pts: string[] = [`${a.x + ux * start},${a.y + uy * start}`];
  const teeth = 5;
  for (let i = 1; i <= teeth * 2; i++) {
    const t = start + (span * i) / (teeth * 2 + 1);
    const off = (i % 2 === 0 ? -1 : 1) * 5;
    pts.push(`${a.x + ux * t + nx * off},${a.y + uy * t + ny * off}`);
  }
  pts.push(`${b.x - ux * 12},${b.y - uy * 12}`);
  return pts.join(" ");
};
const arrowEnd = (m: Molecule): { x1: number; y1: number; x2: number; y2: number } => {
  const rad = (m.angle * Math.PI) / 180;
  return { x1: m.x + Math.cos(rad) * 12, y1: m.y + Math.sin(rad) * 12, x2: m.x + Math.cos(rad) * 33, y2: m.y + Math.sin(rad) * 33 };
};
</script>

<template>
  <svg viewBox="0 0 460 310" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`${uid}-pane`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.18" />
        <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.05" />
        <stop offset="1" stop-color="#0c1122" stop-opacity="0.42" />
      </linearGradient>
      <radialGradient :id="`${uid}-mol`" cx="0.35" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.45" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.34" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="26" y="24" width="408" height="226" rx="18" :fill="paint('pane')" stroke="rgba(96,165,250,0.36)" stroke-width="1.6" />
    <path d="M48 37 Q230 27 412 37" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round" />
    <g :fill="paint('halo')">
      <circle v-for="(m, i) in molecules" :key="`h${i}`" :cx="m.x" :cy="m.y" r="21" />
    </g>
    <g v-if="step >= 2" fill="none" stroke="var(--c-accent)" stroke-width="1.8" opacity="0.68">
      <polyline v-for="(pair, i) in pairs" :key="i" :points="springPath(pair)" stroke-linejoin="round" stroke-linecap="round" />
    </g>
    <g :fill="paint('mol')" stroke="rgba(255,255,255,0.55)" stroke-width="1.1">
      <circle v-for="(m, i) in molecules" :key="`m${i}`" :cx="m.x" :cy="m.y" r="8.6" />
    </g>
    <g fill="rgba(255,255,255,0.62)">
      <circle v-for="(m, i) in molecules" :key="`hl${i}`" :cx="m.x - 2.7" :cy="m.y - 2.9" r="1.9" />
    </g>
    <g v-if="step >= 1" stroke="var(--c-sky)" stroke-width="2.6" stroke-linecap="round">
      <template v-for="(m, i) in molecules" :key="`v${i}`">
        <line :x1="arrowEnd(m).x1" :y1="arrowEnd(m).y1" :x2="arrowEnd(m).x2" :y2="arrowEnd(m).y2" />
      </template>
    </g>
    <g v-if="step >= 1" fill="var(--c-sky)">
      <template v-for="(m, i) in molecules" :key="`tip${i}`">
        <circle :cx="arrowEnd(m).x2" :cy="arrowEnd(m).y2" r="3" />
      </template>
    </g>

    <text v-if="step === 0" x="230" y="292" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">物体内部的大量分子</text>
    <g v-if="step >= 1">
      <line x1="94" y1="282" x2="94" y2="296" stroke="var(--c-sky)" stroke-width="3" stroke-linecap="round" />
      <circle cx="94" cy="282" r="3" fill="var(--c-sky)" />
      <text x="106" y="296" font-size="16" fill="var(--c-sky)">分子热运动的动能</text>
    </g>
    <g v-if="step >= 2">
      <polyline
        points="232,288 240,282 248,294 256,282 264,294 272,282 280,288"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2.2"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      <text x="288" y="296" font-size="16" fill="var(--c-accent)">分子间相互作用的势能</text>
    </g>
  </svg>
</template>
