<!--
  第 14 页：正弦式交变电流的 u-t 图像，画两个周期，标出峰值 U_m、-U_m 与周期 T。
-->
<template>
  <div class="figure">
    <CoordAxes
      :x-range="[0, 13.2]"
      :y-range="[-1.35, 1.35]"
      :x-axis="{ quantity: 't' }"
      :y-axis="{ quantity: 'u' }"
      :ticks="{ x: [], y: [], labels: false, origin: true }"
      :curves="curves"
      :labels="labels"
      :view="{ width: 820, height: 280 }"
    />
  </div>
</template>

<script setup lang="ts">
const { PI } = Math;

const curves = [
  {
    formula: (x: number): number => Math.sin(x),
    color: "var(--c-accent)",
    width: 3.2,
  },
];

const labels = [
  {
    x: PI / 2,
    y: 1,
    tex: "U_m",
    anchor: "top" as const,
    dy: -8,
    size: 21,
    color: "var(--c-accent)",
    halo: true,
    dot: true,
    dotColor: "var(--c-accent)",
  },
  {
    x: (3 * PI) / 2,
    y: -1,
    tex: "-U_m",
    anchor: "bottom" as const,
    dy: 8,
    size: 21,
    halo: true,
    dot: true,
    dotColor: "var(--c-accent)",
  },
  {
    x: PI,
    y: 0,
    tex: String.raw`\frac{T}{2}`,
    anchor: "top" as const,
    dy: 14,
    size: 19,
    halo: true,
  },
  { x: 2 * PI, y: 0, tex: "T", anchor: "top" as const, dy: 14, size: 19, halo: true },
];
</script>
