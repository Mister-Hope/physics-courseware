<script setup lang="ts">
// 第 8 页：某次实验的 T²-l 数据与过原点的拟合直线（斜率 4.03 s²/m，对应 g = 4π²/4.03 ≈ 9.8 m/s²）
const DATA = [
  { x: 0.2, y: 0.81 },
  { x: 0.4, y: 1.61 },
  { x: 0.6, y: 2.4 },
  { x: 0.8, y: 3.24 },
  { x: 1, y: 4.03 },
];

const labels = DATA.map((p) => ({
  x: p.x,
  y: p.y,
  text: " ",
  dot: 5,
  dotColor: "var(--c-accent)",
}));

const fit = (l: number): number => 4.03 * l;
</script>

<template>
  <CoordAxes
    :x-range="[0, 1.15]"
    :y-range="[0, 4.6]"
    :x-axis="{ quantity: 'l', unit: 'm' }"
    :y-axis="{ quantity: 'T', sup: '2' }"
    :ticks="{ x: [0.2, 0.4, 0.6, 0.8, 1.0], y: [1, 2, 3, 4] }"
    :view="{ width: 500, height: 330 }"
    :curves="[{ formula: fit, color: 'var(--c-accent-2)', width: 3 }]"
    :labels="labels"
  />
</template>
