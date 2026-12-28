<script setup lang="ts">
import { computed } from "vue";

import type { PointLabel } from "../../../workspace/shared/components/label-text";

// 第 11 页：教材 2.2 例题，从 B 点（正向最大位移）开始计时，x = 0.1 cos(2πt) m
const samples = computed(() =>
  Array.from({ length: 201 }, (_, i) => {
    const t = (1.02 * i) / 200;
    return { x: t, y: 0.1 * Math.cos(2 * Math.PI * t) };
  }),
);

const labels: PointLabel[] = [
  { x: 0, y: 0.1, text: "B", anchor: "top", dx: 12, dy: -4, dot: 3, dotColor: "var(--c-accent)" },
  {
    x: 0.5,
    y: -0.1,
    text: "C",
    anchor: "bottom",
    dx: 12,
    dy: 4,
    dot: 3,
    dotColor: "var(--c-accent)",
  },
];
</script>

<template>
  <CoordAxes
    :x-range="[0, 1.12]"
    :y-range="[-0.14, 0.14]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'x', unit: 'm' }"
    :ticks="{ x: [0.25, 0.5, 0.75, 1], y: [-0.1, 0, 0.1], origin: false }"
    :view="{ width: 500, height: 300 }"
    :curves="[{ points: samples, color: 'var(--c-accent)', width: 3 }]"
    :labels="labels"
  />
</template>
