<script setup lang="ts">
/**
 * 第 22 页：粗糙水平面上滑行的 Ek-x 图像——图线斜率表示合力。 图线从 (0, 20 J) 到 (10 m, 0)，斜率 -2 N，对应 m = 1 kg、μ = 0.2。 step 1
 * 显示斜率三角形，step 2 标注"斜率 = F合"。
 */
import { computed } from "vue";

const { step = 0 } = defineProps<{
  /** 当前点击步数（传 $clicks） */
  step?: number;
}>();

const curves = computed(() => [
  {
    points: [
      { x: 0, y: 20 },
      { x: 10, y: 0 },
    ],
    color: "var(--c-accent)",
    width: 3.4,
  },
  {
    points: [
      { x: 0, y: 20 },
      { x: 10, y: 20 },
    ],
    color: "var(--c-text-dim)",
    width: 1.6,
    dashed: true,
    opacity: 0.8,
    showAt: 1,
  },
  {
    points: [
      { x: 10, y: 20 },
      { x: 10, y: 0 },
    ],
    color: "var(--c-text-dim)",
    width: 1.6,
    dashed: true,
    opacity: 0.8,
    showAt: 1,
  },
]);

const areas = computed(() => [
  {
    points: [
      { x: 0, y: 20 },
      { x: 10, y: 20 },
      { x: 10, y: 0 },
    ],
    fill: "var(--c-accent-2)",
    fillOpacity: 0.1,
    showAt: 1,
  },
]);

const labels = computed(() => [
  { x: 0, y: 20, dot: 5 },
  { x: 10, y: 0, dot: 5 },
  {
    x: 5,
    y: 20,
    tex: String.raw`\Delta x=10\ \text{m}`,
    anchor: "bottom" as const,
    dy: -6,
    size: 16,
    color: "var(--c-text-dim)",
    showAt: 1,
  },
  {
    x: 10,
    y: 10,
    tex: String.raw`\Delta E_k=-20\ \text{J}`,
    anchor: "left" as const,
    dx: -8,
    size: 16,
    color: "var(--c-text-dim)",
    showAt: 1,
  },
  {
    x: 4.4,
    y: 16.2,
    tex: String.raw`\text{斜率}=F_{\text{合}}=-2\ \text{N}`,
    anchor: "center" as const,
    size: 17,
    color: "var(--c-accent)",
    showAt: 2,
  },
]);
</script>

<template>
  <div class="ekx-graph">
    <CoordAxes
      :x-range="[0, 11]"
      :y-range="[0, 22.5]"
      :x-axis="{ quantity: 'x', unit: 'm' }"
      :y-axis="{ quantity: 'E', sub: 'k', unit: 'J' }"
      :view="{ width: 760, height: 430 }"
      :ticks="{ x: [2, 4, 6, 8, 10], y: [5, 10, 15, 20] }"
      :curves="curves"
      :areas="areas"
      :labels="labels"
      :step="step"
    />
  </div>
</template>

<style scoped>
.ekx-graph {
  width: 100%;
  max-width: 760px;
  margin-inline: auto;
}
</style>
