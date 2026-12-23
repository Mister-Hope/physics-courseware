<!--
  第 5 页：上方的频闪位置条 + 下方的 x-t 坐标图（x = 4 sin(2.5πt) cm，T = 0.8 s）。
  step：1 建立坐标 → 2 描点 → 3 连成曲线。曲线与点都由同一公式算出。
-->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const A = 4;
const T = 0.8;
const EQ = 260;
const SCALE = 42.5;

/** 每 0.05 s 一次，共 16 个点（0 ~ 0.75 s） */
const dots = Array.from({ length: 16 }, (_, i) => {
  const t = Number((i * 0.05).toFixed(2));
  return { t, x: A * Math.sin((2 * Math.PI * t) / T) };
});

const strip = dots.map((d, i) => ({
  cx: EQ + d.x * SCALE,
  opacity: 0.3 + i * 0.033,
}));

const curvePoints = computed(() => {
  const pts: { x: number; y: number }[] = [];

  for (let i = 0; i <= 160; i += 1) {
    const t = (0.8 * i) / 160;
    pts.push({ x: t, y: A * Math.sin((2 * Math.PI * t) / T) });
  }

  return pts;
});
</script>

<template>
  <div class="strobe-graph">
    <svg viewBox="0 0 520 78" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="sg21-ghost" cx="0.36" cy="0.3" r="0.75">
          <stop offset="0" stop-color="#fff3c4" stop-opacity="0.95" />
          <stop offset="0.45" stop-color="#f5c35a" stop-opacity="0.5" />
          <stop offset="1" stop-color="#b06c1d" stop-opacity="0.18" />
        </radialGradient>
      </defs>
      <line
        x1="20"
        y1="36"
        x2="500"
        y2="36"
        stroke="var(--c-text-dim)"
        stroke-width="2.6"
        opacity="0.25"
      />
      <line
        x1="260"
        y1="2"
        x2="260"
        y2="66"
        stroke="var(--c-text-dim)"
        stroke-width="1.4"
        stroke-dasharray="5 5"
        opacity="0.6"
      />
      <circle
        v-for="(spot, index) in strip"
        :key="index"
        :cx="spot.cx"
        cy="36"
        r="10"
        fill="url(#sg21-ghost)"
        stroke="var(--c-accent-light)"
        stroke-width="1.6"
        :opacity="spot.opacity"
      />
    </svg>
    <CoordAxes
      :x-range="[0, 0.84]"
      :y-range="[-5.2, 5.2]"
      :x-axis="{ quantity: 't', unit: 's' }"
      :y-axis="{ quantity: 'x', unit: 'cm' }"
      :ticks="{ x: [0.2, 0.4, 0.6, 0.8], y: [-4, 4] }"
      :view="{ width: 520, height: 290 }"
      :curves="[{ points: curvePoints, color: 'var(--c-accent)', width: 3, showAt: 3 }]"
      :step="step"
    >
      <template #overlay="{ x, y }">
        <g :style="{ visibility: step >= 2 ? 'visible' : 'hidden' }">
          <circle
            v-for="(dot, index) in dots"
            :key="`halo-${index}`"
            :cx="x(dot.t)"
            :cy="y(dot.x)"
            r="11"
            fill="var(--c-accent)"
            opacity="0.16"
          />
          <circle
            v-for="(dot, index) in dots"
            :key="index"
            :cx="x(dot.t)"
            :cy="y(dot.x)"
            r="5"
            fill="var(--c-accent)"
          />
        </g>
      </template>
    </CoordAxes>
  </div>
</template>

<style scoped>
.strobe-graph {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
</style>
