<!-- 第 8 页：T²-l 数据点与过原点的拟合直线；第 1 击起显示曲线与点 -->
<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();

const DATA = [
  { x: 0.6, y: 2.425 },
  { x: 0.75, y: 3.014 },
  { x: 0.9, y: 3.641 },
  { x: 1.05, y: 4.219 },
  { x: 1.2, y: 4.844 },
];

const fit = [
  { x: 0, y: 0 },
  { x: 1.25, y: 5.04 },
];

const curves = [
  { points: fit, color: "var(--c-accent)", width: 7, opacity: 0.12, showAt: 1 },
  { points: fit, color: "var(--c-accent)", width: 2.8, showAt: 1 },
];

const labels = DATA.map((p) => ({
  x: p.x,
  y: p.y,
  dot: 5,
  dotColor: "var(--c-accent)",
  showAt: 1,
}));
</script>

<template>
  <CoordAxes
    :x-range="[0, 1.35]"
    :y-range="[0, 5.5]"
    :x-axis="{ quantity: 'l', unit: 'm' }"
    :y-axis="{ quantity: 'T', sup: '2' }"
    :ticks="{ x: [0.3, 0.6, 0.9, 1.2], y: [1, 2, 3, 4, 5] }"
    :view="{ width: 620, height: 340 }"
    :curves="curves"
    :labels="labels"
    :step="step"
  />
</template>
