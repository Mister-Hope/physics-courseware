<!-- 1.4 第 6 页：分子势能随距离变化（定性曲线，最小值在 r0） -->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

/** 归一化的势能曲线：r0 处取 −1，r→∞ 时趋于 0；只用形态，不给数值 */
const potentialAt = (u: number): number => u ** -12 - 2 * u ** -6;

const curve = computed(() => {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i <= 240; i++) {
    const u = 0.86 + ((4.5 - 0.86) * i) / 240;
    points.push({ x: u, y: potentialAt(u) });
  }
  return points;
});

const curves = computed(() => [
  { points: curve.value, color: "var(--c-accent)", width: 3.4 },
  {
    points: [
      { x: 1, y: -1 },
      { x: 1, y: 0 },
    ],
    color: "var(--c-text-dim)",
    width: 1.3,
    dashed: true,
    showAt: 1,
  },
]);

const labels = computed(() => [
  {
    x: 1,
    y: 0.04,
    tex: "r_0",
    anchor: "top" as const,
    size: 18,
    showAt: 1,
  },
  {
    x: 1,
    y: -1.14,
    parts: [{ text: "势能最小" }],
    anchor: "bottom" as const,
    size: 15,
    color: "var(--c-accent)",
    showAt: 2,
  },
]);
</script>

<template>
  <div class="epc">
    <CoordAxes
      :x-range="[0, 4.6]"
      :y-range="[-1.35, 1.95]"
      :x-axis="{ quantity: 'r', side: 'bottom' }"
      :y-axis="{ quantity: 'E', sub: 'p', side: 'left' }"
      :view="{ width: 620, height: 390 }"
      :ticks="{ x: [], y: [], origin: false }"
      :curves="curves"
      :labels="labels"
      :step="step"
      :font-scale="0.92"
    />
  </div>
</template>

<style scoped>
.epc :deep(svg) {
  width: 100%;
  height: auto;
}
</style>
