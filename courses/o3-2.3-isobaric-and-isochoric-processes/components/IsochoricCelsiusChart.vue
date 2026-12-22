<!-- 第 5 页等容变化的摄氏温标图：先给测量点，第 1 击连出一次函数线，第 2 击强调纵轴截距 p0 不在原点 -->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

// p = k(t + 273.15)，k = p0 / T0 = 1.00×10^5 / 273.15 Pa/K
const k = 1e5 / 273.15;
const tValues = [0, 100, 200];
const measured = tValues.map((t) => ({ x: t, y: k * (t + 273.15) }));

const curves = computed(() => [
  // 测量区间 0～200 ℃ 内的一次函数线，点击 1 后出现；负温区与更长区间不提前泄题
  { points: measured, color: "var(--c-velocity)", width: 3, showAt: 1 },
]);

const labels = computed(() => [
  ...measured.map(({ x, y }) => ({ x, y, dot: 6, dotColor: "var(--c-velocity)" })),
  // 第 2 击才用暖金强调纵轴截距：(0, 1.00×10^5 Pa)，它不过原点
  { x: 0, y: 1e5, dot: 7, dotColor: "var(--c-accent)", showAt: 2 },
]);
</script>

<template>
  <CoordAxes
    :x-range="[-150, 250]"
    :y-range="[0, 2e5]"
    :x-axis="{ quantity: 't', unit: '℃' }"
    :y-axis="{ quantity: 'p', unit: 'Pa' }"
    :ticks="{ labels: false }"
    :curves="curves"
    :labels="labels"
    :step="step"
  />
</template>
