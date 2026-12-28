<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

import type { PointLabel } from "../../../workspace/shared/components/label-text";

/**
 * 3.2 波的描述 · 第 9 页「微移法」： 点击 1：把同一列波沿传播方向平滑右移 λ/8（0.25 m，历时 0.8 s）， 原来在 P 的质点落到 P′——P 向下运动；点击 2：叠出 P
 * 的速度方向箭头。
 */
const { step = 0 } = defineProps<{ step?: number }>();

const shift = ref(0);
let raf = 0;
let start = 0;
let done = false;

const ease = (u: number): number => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);

const stop = (): void => {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
};

const play = (): void => {
  stop();
  done = false;
  start = performance.now();
  const tick = (now: number): void => {
    const p = Math.min(1, (now - start) / 800);
    shift.value = 0.25 * ease(p);
    if (p < 1) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = 0;
      done = true;
    }
  };
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  if (step >= 1) play();
});
watch(
  () => step,
  (s) => {
    if (s >= 1) {
      if (!done && raf === 0) play();
    } else {
      stop();
      shift.value = 0;
      done = false;
    }
  },
);
onBeforeUnmount(stop);

const waveBase = (x: number): number => Math.sin(Math.PI * x);
const waveShifted = (x: number): number => Math.sin(Math.PI * (x - shift.value));
const curves = computed(() => [
  { formula: waveBase, samples: 300, color: "var(--c-accent)", width: 9, opacity: 0.08 },
  { formula: waveBase, samples: 300, color: "var(--c-accent)", width: 5, opacity: 0.14 },
  { formula: waveBase, samples: 300, color: "url(#w32-shift-base)", width: 3.2 },
  {
    formula: waveShifted,
    samples: 300,
    color: "var(--c-accent-2)",
    width: 8,
    opacity: 0.07,
    dashed: true,
    showAt: 1,
  },
  {
    formula: waveShifted,
    samples: 300,
    color: "var(--c-accent-2)",
    width: 4.5,
    opacity: 0.13,
    dashed: true,
    showAt: 1,
  },
  {
    formula: waveShifted,
    samples: 300,
    color: "url(#w32-shift-next)",
    width: 2.8,
    dashed: true,
    showAt: 1,
  },
]);
const labels = computed<PointLabel[]>(() => [
  {
    x: 0.25,
    y: Math.SQRT1_2,
    tex: "P",
    anchor: "top-right",
    dot: 5,
    color: "var(--c-accent)",
  },
  { x: 3.1, y: 1.32, text: "传播方向", anchor: "bottom", size: 14, color: "var(--c-text-dim)" },
  ...(step >= 1
    ? ([
        { x: 0.25, y: 0, tex: "P'", anchor: "bottom-right", dot: 5, color: "var(--c-accent-2)" },
      ] satisfies PointLabel[])
    : []),
  ...(step >= 2
    ? ([
        { x: 0.36, y: 0.46, tex: "v", anchor: "left", size: 18, color: "var(--c-accent-2)" },
      ] satisfies PointLabel[])
    : []),
]);
</script>

<template>
  <CoordAxes
    :x-range="[0, 4.4]"
    :y-range="[-1.5, 1.55]"
    :x-axis="{ quantity: 'x', unit: 'm' }"
    :y-axis="{ quantity: 'y', unit: 'cm' }"
    :curves="curves"
    :labels="labels"
    :ticks="{ x: [1, 2, 3, 4], y: [-1, 1] }"
    :view="{ width: 700, height: 360 }"
    :font-scale="1.2"
    :step="step"
  >
    <template #overlay="{ x, y }">
      <defs>
        <linearGradient id="w32-shift-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe8a3" />
          <stop offset="0.5" stop-color="#e2a846" />
          <stop offset="1" stop-color="#b07a1e" />
        </linearGradient>
        <linearGradient id="w32-shift-next" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a9c9ff" />
          <stop offset="0.5" stop-color="#3b82f6" />
          <stop offset="1" stop-color="#1d4ed8" />
        </linearGradient>
      </defs>
      <CourseArrow
        :from="{ x: x(2.7), y: y(1.15) }"
        :to="{ x: x(3.7), y: y(1.15) }"
        stroke="var(--c-text-dim)"
        :stroke-width="1.4"
        :head-size="6"
      />
      <CourseArrow
        v-if="step >= 2"
        :from="{ x: x(0.25), y: y(Math.SQRT1_2) }"
        :to="{ x: x(0.25), y: y(0.18) }"
        stroke="var(--c-accent-2)"
        :stroke-width="2.2"
        :head-size="7"
      />
    </template>
  </CoordAxes>
</template>
