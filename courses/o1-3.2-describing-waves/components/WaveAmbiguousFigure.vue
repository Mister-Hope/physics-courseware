<script setup lang="ts">
import type { PointLabel } from "../../../workspace/shared/components/label-text";
/** 3.2 波的描述 · 思考与讨论：只给两个时刻的波形，不能唯一判定传播方向 */
const waveSolid = (x: number): number => Math.sin(Math.PI * x);
const waveDashed = (x: number): number => Math.sin(Math.PI * (x - 0.3));
const curves = [
  { formula: waveSolid, samples: 300, color: "var(--c-accent)", width: 9, opacity: 0.08 },
  { formula: waveSolid, samples: 300, color: "var(--c-accent)", width: 5, opacity: 0.14 },
  { formula: waveSolid, samples: 300, color: "url(#w32-ambiguous-solid)", width: 3.2 },
  {
    formula: waveDashed,
    samples: 300,
    color: "var(--c-accent-2)",
    width: 8,
    opacity: 0.07,
    dashed: true,
  },
  {
    formula: waveDashed,
    samples: 300,
    color: "var(--c-accent-2)",
    width: 4.5,
    opacity: 0.13,
    dashed: true,
  },
  {
    formula: waveDashed,
    samples: 300,
    color: "url(#w32-ambiguous-dashed)",
    width: 2.8,
    dashed: true,
  },
];
const labels: PointLabel[] = [
  { x: 0.95, y: 1.35, text: "实线", anchor: "top-left", size: 14, color: "var(--c-accent)" },
  { x: 0.42, y: -1.24, text: "虚线", anchor: "top-left", size: 14, color: "var(--c-accent-2)" },
];
</script>

<template>
  <CoordAxes
    :x-range="[0, 4.4]"
    :y-range="[-1.5, 1.5]"
    :x-axis="{ quantity: 'x', unit: 'm' }"
    :y-axis="{ quantity: 'y', unit: 'cm' }"
    :curves="curves"
    :labels="labels"
    :ticks="{ x: [1, 2, 3, 4], y: [-1, 1] }"
    :view="{ width: 700, height: 360 }"
    :font-scale="1.2"
  >
    <template #overlay>
      <defs>
        <linearGradient id="w32-ambiguous-solid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe8a3" />
          <stop offset="0.5" stop-color="#e2a846" />
          <stop offset="1" stop-color="#b07a1e" />
        </linearGradient>
        <linearGradient id="w32-ambiguous-dashed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a9c9ff" />
          <stop offset="0.5" stop-color="#3b82f6" />
          <stop offset="1" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
    </template>
  </CoordAxes>
</template>
