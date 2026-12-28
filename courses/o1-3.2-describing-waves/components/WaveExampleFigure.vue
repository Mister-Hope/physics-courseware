<script setup lang="ts">
import type { PointLabel } from "../../../workspace/shared/components/label-text";
/** 3.2 波的描述 · 例题：波长 0.24 m 的正弦波，0.5 s 后的波形（虚线） */
const waveSolid = (x: number): number => Math.sin((2 * Math.PI * x) / 0.24);
const waveDashed = (x: number): number => Math.sin((2 * Math.PI * (x - 0.18)) / 0.24);
const curves = [
  { formula: waveSolid, samples: 420, color: "var(--c-accent)", width: 9, opacity: 0.08 },
  { formula: waveSolid, samples: 420, color: "var(--c-accent)", width: 5, opacity: 0.14 },
  { formula: waveSolid, samples: 420, color: "url(#w32-example-solid)", width: 3.2 },
  {
    formula: waveDashed,
    samples: 420,
    color: "var(--c-accent-2)",
    width: 8,
    opacity: 0.07,
    dashed: true,
  },
  {
    formula: waveDashed,
    samples: 420,
    color: "var(--c-accent-2)",
    width: 4.5,
    opacity: 0.13,
    dashed: true,
  },
  {
    formula: waveDashed,
    samples: 420,
    color: "url(#w32-example-dashed)",
    width: 2.8,
    dashed: true,
  },
];
const labels: PointLabel[] = [
  { x: 0.12, y: 1.28, text: "实线", anchor: "top-left", size: 14, color: "var(--c-accent)" },
  { x: 0.27, y: 1.22, text: "虚线", anchor: "top-left", size: 14, color: "var(--c-accent-2)" },
];
</script>

<template>
  <CoordAxes
    :x-range="[0, 0.42]"
    :y-range="[-1.5, 1.5]"
    :x-axis="{ quantity: 'x', unit: 'm' }"
    :y-axis="{ quantity: 'y', unit: 'cm' }"
    :curves="curves"
    :labels="labels"
    :ticks="{ x: [0.12, 0.24, 0.36], y: [-1, 1] }"
    :view="{ width: 700, height: 360 }"
    :font-scale="1.2"
  >
    <template #overlay>
      <defs>
        <linearGradient id="w32-example-solid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe8a3" />
          <stop offset="0.5" stop-color="#e2a846" />
          <stop offset="1" stop-color="#b07a1e" />
        </linearGradient>
        <linearGradient id="w32-example-dashed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a9c9ff" />
          <stop offset="0.5" stop-color="#3b82f6" />
          <stop offset="1" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
    </template>
  </CoordAxes>
</template>
