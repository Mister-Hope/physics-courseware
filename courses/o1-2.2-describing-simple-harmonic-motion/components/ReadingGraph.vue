<script setup lang="ts">
import { computed } from "vue";

// 第 12 页：振动图像 x = 0.2 sin(πt + π/3) m（A = 0.2 m，T = 2 s，φ = π/3）
const samples = computed(() =>
  Array.from({ length: 201 }, (_, i) => {
    const t = (3.4 * i) / 200;
    return { x: t, y: 0.2 * Math.sin(Math.PI * t + Math.PI / 3) };
  }),
);
</script>

<template>
  <CoordAxes
    :x-range="[0, 3.4]"
    :y-range="[-0.26, 0.26]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'x', unit: 'm' }"
    :ticks="{ x: [0, 1, 2, 3], y: [-0.2, 0, 0.2], origin: false }"
    :view="{ width: 500, height: 330 }"
    :curves="[{ points: samples, color: 'var(--c-accent)', width: 3 }]"
  />
</template>
