<script setup lang="ts">
import { computed } from "vue";

// 第 13 页：甲、乙两单摆的振动图像：x甲 = 5 sin(πt) cm，x乙 = 5 sin(πt/2) cm
const samplesA = computed(() =>
  Array.from({ length: 201 }, (_, i) => {
    const t = (4.7 * i) / 200;
    return { x: t, y: 5 * Math.sin(Math.PI * t) };
  }),
);
const samplesB = computed(() =>
  Array.from({ length: 201 }, (_, i) => {
    const t = (4.7 * i) / 200;
    return { x: t, y: 5 * Math.sin((Math.PI * t) / 2) };
  }),
);
</script>

<template>
  <CoordAxes
    :x-range="[0, 4.7]"
    :y-range="[-5.6, 5.6]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'x', unit: 'cm' }"
    :ticks="{ x: [1, 2, 3, 4], y: [-5, 5] }"
    :view="{ width: 500, height: 330 }"
    :curves="[
      { points: samplesA, color: 'var(--c-accent)', width: 3 },
      { points: samplesB, color: 'var(--c-accent-2)', width: 3 },
    ]"
  />
</template>
