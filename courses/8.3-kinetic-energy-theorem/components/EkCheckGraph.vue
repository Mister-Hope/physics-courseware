<script setup lang="ts">
/**
 * 第 26 页当堂检测：Ek-x 图像（0–2 m 上升，2–4 m 水平）。 0–2 m 斜率 2 J/m → F合 = 2 N；2–4 m 斜率 0 → F合 = 0。 step 1、2
 * 分别标出两段的合力。
 */
import { computed } from "vue";

const { step = 0 } = defineProps<{
  /** 当前点击步数（传 $clicks） */
  step?: number;
}>();

const curves = [
  {
    points: [
      { x: 0, y: 0 },
      { x: 2, y: 4 },
      { x: 4, y: 4 },
    ],
    color: "var(--c-accent)",
    width: 3.4,
  },
];

const labels = computed(() => [
  { x: 2, y: 4, dot: 5 },
  { x: 4, y: 4, dot: 5 },
  {
    x: 1.35,
    y: 0.75,
    tex: String.raw`F_{\text{合}}=2\ \text{N}`,
    anchor: "center" as const,
    size: 16,
    color: "var(--c-accent)",
    showAt: 1,
  },
  {
    x: 3,
    y: 2.8,
    tex: String.raw`F_{\text{合}}=0`,
    anchor: "center" as const,
    size: 16,
    color: "var(--c-accent)",
    showAt: 2,
  },
]);
</script>

<template>
  <div class="ek-check-graph">
    <CoordAxes
      :x-range="[0, 4.6]"
      :y-range="[0, 5.4]"
      :x-axis="{ quantity: 'x', unit: 'm' }"
      :y-axis="{ quantity: 'E', sub: 'k', unit: 'J' }"
      :view="{ width: 760, height: 430 }"
      :ticks="{ x: [1, 2, 3, 4], y: [2, 4] }"
      :curves="curves"
      :labels="labels"
      :step="step"
    />
  </div>
</template>

<style scoped>
.ek-check-graph {
  width: 100%;
  max-width: 760px;
  margin-inline: auto;
}
</style>
