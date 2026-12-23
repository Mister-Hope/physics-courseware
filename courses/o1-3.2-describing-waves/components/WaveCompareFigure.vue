<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 3.2 波的描述 · 第 3 页「波形图与振动图像」同步联动： 左图是绳波在时刻 t 的“照片”（x 轴为位置），P 固定在 x=0.75 m； 右图是同一个 P 在各时刻的位移“录像”（t
 * 轴为时间），亮点随左图的 P 同步上下。 波 y = sin π(x − t)，v=1 m/s，λ=2 m，T=2 s；故 y_P(t)=sin π(0.75 − t)。
 */
const { showDetails = true } = defineProps<{ showDetails?: boolean }>();

const root = ref<HTMLElement | null>(null);
const t = ref(0);
let raf = 0;
let last = 0;

const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (root.value && root.value.getClientRects().length > 0) t.value = (t.value + dt) % 4;
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const waveAt = (x: number): number => Math.sin(Math.PI * (x - t.value));

const waveX = (x: number): number => Math.sin(Math.PI * (x - t.value));
const curvesX = computed(() => [
  { formula: waveX, samples: 300, color: "var(--c-accent)", width: 9, opacity: 0.08 },
  { formula: waveX, samples: 300, color: "var(--c-accent)", width: 5, opacity: 0.14 },
  { formula: waveX, samples: 300, color: "url(#w32-compare-x)", width: 3.2 },
]);
const waveT = (time: number): number => Math.sin(Math.PI * (0.75 - time));
const curvesT = [
  { formula: waveT, samples: 300, color: "var(--c-accent-2)", width: 9, opacity: 0.08 },
  { formula: waveT, samples: 300, color: "var(--c-accent-2)", width: 5, opacity: 0.14 },
  { formula: waveT, samples: 300, color: "url(#w32-compare-t)", width: 3.2 },
];
</script>

<template>
  <div ref="root" class="wc-grid">
    <div class="wc-panel">
      <CoordAxes
        :x-range="[0, 4.4]"
        :y-range="[-1.35, 1.35]"
        :x-axis="{ quantity: 'x', unit: 'm' }"
        :y-axis="{ quantity: 'y', unit: 'cm' }"
        :curves="curvesX"
        :ticks="{ x: [1, 2, 3, 4], y: [-1, 1] }"
        :view="{ width: 640, height: 250 }"
        :font-scale="1.35"
      >
        <template #overlay="{ x, y }">
          <defs>
            <linearGradient id="w32-compare-x" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#ffe8a3" />
              <stop offset="0.5" stop-color="#e2a846" />
              <stop offset="1" stop-color="#b07a1e" />
            </linearGradient>
          </defs>
          <line
            :x1="x(0.75)"
            :y1="y(-1.3)"
            :x2="x(0.75)"
            :y2="y(1.3)"
            stroke="var(--c-accent-2)"
            stroke-width="1.2"
            stroke-dasharray="4 6"
            opacity="0.45"
          />
          <circle
            :cx="x(0.75)"
            :cy="y(waveAt(0.75))"
            r="7"
            fill="var(--c-accent-2)"
            stroke="var(--c-bg)"
            stroke-width="2"
          />
          <text
            :x="x(0.75) - 10"
            :y="y(1.25)"
            text-anchor="end"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="30"
            fill="var(--c-accent-2)"
          >
            P
          </text>
        </template>
      </CoordAxes>
      <div class="wc-cap" :style="{ visibility: showDetails ? 'visible' : 'hidden' }">
        波形图：某一时刻<span class="nowrap">各个质点</span>的位移
      </div>
    </div>
    <div class="wc-panel">
      <CoordAxes
        :x-range="[0, 4.4]"
        :y-range="[-1.35, 1.35]"
        :x-axis="{ quantity: 't', unit: 's' }"
        :y-axis="{ quantity: 'y', unit: 'cm' }"
        :curves="curvesT"
        :ticks="{ x: [1, 2, 3, 4], y: [-1, 1] }"
        :view="{ width: 640, height: 250 }"
        :font-scale="1.35"
      >
        <template #overlay="{ x, y }">
          <defs>
            <linearGradient id="w32-compare-t" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#a9c9ff" />
              <stop offset="0.5" stop-color="#3b82f6" />
              <stop offset="1" stop-color="#1d4ed8" />
            </linearGradient>
          </defs>
          <line
            :x1="x(t)"
            :y1="y(-1.3)"
            :x2="x(t)"
            :y2="y(waveAt(0.75))"
            stroke="var(--c-accent-2)"
            stroke-width="1.2"
            stroke-dasharray="4 6"
            opacity="0.5"
          />
          <circle
            :cx="x(t)"
            :cy="y(waveAt(0.75))"
            r="7"
            fill="var(--c-accent-2)"
            stroke="var(--c-bg)"
            stroke-width="2"
          />
        </template>
      </CoordAxes>
      <div class="wc-cap" :style="{ visibility: showDetails ? 'visible' : 'hidden' }">
        P 点的振动图像：<span class="nowrap">各个时刻</span>的位移
      </div>
    </div>
  </div>
</template>
