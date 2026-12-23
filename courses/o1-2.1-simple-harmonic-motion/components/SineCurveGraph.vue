<script setup lang="ts">
import { computed } from "vue";

// 第 6、8 页：弹簧振子的 x-t 图，x = 4 sin(2.5πt) cm（A = 4 cm，T = 0.8 s）
const { step = 0, showDots = false } = defineProps<{ step?: number; showDots?: boolean }>();

const samples = computed(() =>
  Array.from({ length: 161 }, (_, i) => {
    const t = (0.8 * i) / 160;
    return { x: t, y: 4 * Math.sin(2.5 * Math.PI * t) };
  }),
);

const checkDots = computed(() =>
  [0.05, 0.1, 0.15, 0.2].map((t) => ({
    t,
    x: 4 * Math.sin(2.5 * Math.PI * t),
  })),
);
</script>

<template>
  <CoordAxes
    :x-range="[0, 0.84]"
    :y-range="[-5.2, 5.2]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'x', unit: 'cm' }"
    :ticks="{ x: [0.2, 0.4, 0.6, 0.8], y: [-4, 4] }"
    :view="{ width: 520, height: 300 }"
    :curves="[{ points: samples, color: 'var(--c-accent)', width: 3 }]"
    :step="step"
  >
    <template #overlay="{ x, y }">
      <g v-if="showDots" :style="{ visibility: step >= 2 ? 'visible' : 'hidden' }">
        <circle
          v-for="dot in checkDots"
          :key="`halo-${dot.t}`"
          :cx="x(dot.t)"
          :cy="y(dot.x)"
          r="11"
          fill="var(--c-accent)"
          opacity="0.16"
        />
        <circle
          v-for="dot in checkDots"
          :key="dot.t"
          :cx="x(dot.t)"
          :cy="y(dot.x)"
          r="5"
          fill="var(--c-accent)"
        />
      </g>
    </template>
  </CoordAxes>
</template>
