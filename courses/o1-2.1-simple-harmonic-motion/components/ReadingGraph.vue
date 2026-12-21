<script setup lang="ts">
import { computed } from "vue";

// 第 10、11 页：教材 2.1 练习与应用第 2 题的振动图像，x = 4 sin(πt/2) cm（A = 4 cm，T = 4 s）
const samples = computed(() =>
  Array.from({ length: 201 }, (_, i) => {
    const t = (4.7 * i) / 200;
    return { x: t, y: 4 * Math.sin((Math.PI * t) / 2) };
  }),
);
</script>

<template>
  <CoordAxes
    :x-range="[0, 4.7]"
    :y-range="[-5.2, 5.2]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'x', unit: 'cm' }"
    :ticks="{ x: [1, 2, 3, 4], y: [-4, 4] }"
    :view="{ width: 500, height: 330 }"
    :curves="[{ points: samples, color: 'var(--c-accent)', width: 3 }]"
  />
</template>
