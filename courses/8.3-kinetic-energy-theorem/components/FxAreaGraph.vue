<script setup lang="ts">
/**
 * 第 23 页：F-x 图像——图线与 x 轴围成的面积表示功。 F 从 0 线性增大到 10 N（x 从 0 到 4 m），面积 ½ × 4 × 10 = 20 J。 step 1
 * 显示面积与"面积 = W"，step 2 标注 W = 20 J。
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
      { x: 4, y: 10 },
    ],
    color: "var(--c-accent)",
    width: 3.4,
  },
];

const areas = computed(() => [
  {
    points: [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 4, y: 10 },
    ],
    fill: "var(--c-accent-2)",
    fillOpacity: 0.18,
    showAt: 1,
  },
]);

const labels = computed(() => [
  { x: 4, y: 10, dot: 5 },
  {
    x: 1.5,
    y: 1.9,
    tex: String.raw`\text{面积}=W`,
    anchor: "center" as const,
    size: 16,
    color: "var(--c-accent)",
    showAt: 1,
  },
  {
    x: 2.4,
    y: 8.8,
    tex: String.raw`W=20\ \text{J}`,
    anchor: "center" as const,
    size: 17,
    color: "var(--c-accent)",
    showAt: 2,
  },
]);
</script>

<template>
  <div class="fx-graph">
    <CoordAxes
      :x-range="[0, 4.6]"
      :y-range="[0, 11.5]"
      :x-axis="{ quantity: 'x', unit: 'm' }"
      :y-axis="{ quantity: 'F', unit: 'N' }"
      :view="{ width: 760, height: 430 }"
      :ticks="{ x: [1, 2, 3, 4], y: [5, 10] }"
      :curves="curves"
      :areas="areas"
      :labels="labels"
      :step="step"
    />
  </div>
</template>

<style scoped>
.fx-graph {
  width: 100%;
  max-width: 760px;
  margin-inline: auto;
}
</style>
