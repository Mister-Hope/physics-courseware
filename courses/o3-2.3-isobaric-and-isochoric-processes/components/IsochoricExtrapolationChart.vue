<!-- 第 6 页等容线的反向延长：初态只留 0～200 ℃ 的测量段，第 1 击才补出到绝对零度的虚线与横轴交点 -->
<script setup lang="ts">
import { computed } from "vue";

import type { PointLabel } from "../../../workspace/shared/components/label-text";

const { step = 0 } = defineProps<{ step?: number }>();

// 同第 5 页：p = k(t + 273.15)，k = 1.00×10^5 / 273.15 Pa/K；令 p = 0 得 t = -273.15 ℃
const k = 1e5 / 273.15;
const tValues = [0, 100, 200];
const measured = tValues.map((t) => ({ x: t, y: k * (t + 273.15) }));
const extrapolation = [
  { x: -273.15, y: 0 },
  { x: 0, y: 1e5 },
];

const curves = computed(() => [
  { points: measured, color: "var(--c-accent)", width: 3 },
  // 低温方向的反向延长线，点击 1 后才出现
  { points: extrapolation, color: "var(--c-accent)", width: 2.3, dashed: true, showAt: 1 },
]);

const labels = computed<PointLabel[]>(() => [
  ...measured.map(({ x, y }) => ({ x, y, dot: 5.5, dotColor: "var(--c-velocity)" })),
  // 横轴交点与标注：第 1 击一起出现，初态不露绝对零度
  {
    x: -273.15,
    y: 0,
    tex: String.raw`-273.15\ ^{\circ}\mathrm{C}`,
    anchor: "bottom-right",
    dx: 4,
    dy: 6,
    color: "var(--c-accent)",
    dot: 6.5,
    dotColor: "var(--c-accent)",
    showAt: 1,
  },
]);
</script>

<template>
  <CoordAxes
    :x-range="[-300, 250]"
    :y-range="[0, 2e5]"
    :x-axis="{ quantity: 't', unit: '℃' }"
    :y-axis="{ quantity: 'p', unit: 'Pa' }"
    :ticks="{ labels: false }"
    :curves="curves"
    :labels="labels"
    :step="step"
  />
</template>
