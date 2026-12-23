<script setup lang="ts">
// 第 3 页：阻尼振动的 x-t 图像；第 1 击显示振幅包络。
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const decay = 0.36;
const amplitude = 4;
const damping = computed(() =>
  Array.from({ length: 161 }, (_, i) => {
    const t = (4 * i) / 160;
    return { x: t, y: amplitude * Math.exp(-decay * t) * Math.cos(2 * Math.PI * t) };
  }),
);
const upper = computed(() =>
  Array.from({ length: 81 }, (_, i) => {
    const t = (4 * i) / 80;
    return { x: t, y: amplitude * Math.exp(-decay * t) };
  }),
);
const lower = computed(() => upper.value.map((p) => ({ x: p.x, y: -p.y })));

const curves = computed(() => [
  { points: damping.value, color: "var(--c-accent)", width: 8, opacity: 0.12 },
  { points: damping.value, color: "var(--c-accent)", width: 3 },
  { points: upper.value, color: "var(--c-accent-2)", width: 2.2, dashed: true, showAt: 1 },
  { points: lower.value, color: "var(--c-accent-2)", width: 2.2, dashed: true, showAt: 1 },
]);
</script>

<template>
  <div class="o126-damp-graph">
    <CoordAxes
      :x-range="[0, 4.15]"
      :y-range="[-4.7, 4.7]"
      :x-axis="{ quantity: 't', unit: 's' }"
      :y-axis="{ quantity: 'x', unit: 'cm' }"
      :ticks="{ x: [1, 2, 3, 4], y: [-4, 0, 4] }"
      :curves="curves"
      :view="{ width: 560, height: 328 }"
      :step="step"
    />
  </div>
</template>
