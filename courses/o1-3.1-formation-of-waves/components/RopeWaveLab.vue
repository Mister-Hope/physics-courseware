<!-- 第 3 页：绳波形成模拟。绳的波源（左端）先向上起振，波前逐个带动右侧质点。
     质点按 y = -A·sin(πk/2 - π(i/8)) 逐帧计算（k=1..5 ↔ t=T/4..5T/4）；
     红标记固定在 i=4（x=258）的位置，只上下振动、不随波右移。 -->
<template>
  <svg viewBox="0 0 820 206" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="o131-rope-lab" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e9b953" />
        <stop offset="0.55" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b8782b" />
      </linearGradient>
    </defs>
    <!-- 平衡位置参考线 -->
    <line
      :x1="x0"
      :y1="axisY"
      :x2="xEnd + 10"
      :y2="axisY"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-dasharray="6 6"
      opacity="0.45"
    />

    <!-- 尚未起振的绳段 -->
    <polyline
      :points="restRope"
      fill="none"
      stroke="#64748b"
      stroke-width="3.6"
      stroke-linecap="round"
      opacity="0.72"
    />
    <!-- 已经起振的绳段 -->
    <polyline
      v-show="k >= 1"
      :points="activeRope"
      fill="none"
      stroke="#e2a846"
      stroke-width="10"
      stroke-linecap="round"
      opacity="0.1"
    />
    <polyline
      v-show="k >= 1"
      :points="activeRope"
      fill="none"
      stroke="url(#o131-rope-lab)"
      stroke-width="4.2"
      stroke-linecap="round"
    />
    <polyline
      v-show="k >= 1"
      :points="activeRope"
      fill="none"
      stroke="#fff2c7"
      stroke-width="1"
      stroke-linecap="round"
      opacity="0.34"
      transform="translate(0 -1.2)"
    />

    <!-- 质点：已起振蓝色实心，未起振灰色空心 -->
    <circle
      v-for="p in particles"
      v-show="p.i !== 4"
      :key="p.i"
      :cx="p.x"
      :cy="p.y"
      :r="5.2"
      :fill="p.started ? 'var(--c-physics)' : '#0f1425'"
      :stroke="p.started ? 'var(--c-physics)' : 'var(--c-text-mute)'"
      stroke-width="1.6"
    />

    <!-- 红标记：x 固定不变 -->
    <line
      :x1="markerX"
      y1="44"
      :x2="markerX"
      y2="166"
      stroke="var(--c-danger)"
      stroke-width="1.3"
      stroke-dasharray="5 5"
      opacity="0.5"
    />
    <circle
      :cx="markerX"
      :cy="markerY"
      r="15"
      fill="#f87171"
      opacity="0.12"
    />
    <circle
      :cx="markerX"
      :cy="markerY"
      r="7.4"
      fill="#f87171"
      stroke="#0f1425"
      stroke-width="1.6"
    />
    <circle :cx="markerX - 2.2" :cy="markerY - 2.2" r="2" fill="#fff" opacity="0.55" />
    <text
      :x="markerX"
      y="196"
      text-anchor="middle"
      font-family="Nunito Sans, system-ui, sans-serif"
      font-size="20"
      fill="var(--c-danger)"
      font-weight="600"
    >
      红标记
    </text>
    <text
      :x="x0"
      y="196"
      text-anchor="middle"
      font-family="Nunito Sans, system-ui, sans-serif"
      font-size="20"
      fill="var(--c-accent-light)"
      font-weight="600"
    >
      波源
    </text>

    <!-- 时刻 -->
    <text
      x="64"
      y="28"
      font-family="KaTeX_Math, Georgia, serif"
      font-style="italic"
      font-size="25"
      fill="var(--c-text)"
    >
      {{ frameLabel }}
    </text>

    <!-- 传播方向 -->
    <CourseArrow
      :from="{ x: 560, y: 42 }"
      :to="{ x: 778, y: 42 }"
      stroke="var(--c-velocity)"
      :stroke-width="2.6"
      :dasharray="'9 6'"
      :head-size="12"
    />
    <text
      x="566"
      y="24"
      font-family="Nunito Sans, system-ui, sans-serif"
      font-size="20"
      fill="var(--c-velocity)"
      font-weight="600"
    >
      传播方向
    </text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const axisY = 108;
const amp = 38;
const x0 = 78;
const dx = 46;
const xEnd = x0 + 15 * dx;
const markerIndex = 4;
const markerX = x0 + markerIndex * dx;

const k = computed(() => Math.max(0, Math.min(5, step)));
const frontX = computed(() => x0 + 2 * k.value * dx);

const frameName = ["0", "T/4", "T/2", "3T/4", "T", "5T/4"];
const frameLabel = computed(() => `t = ${frameName[k.value]}`);

/** 材质坐标 s（以质点间距为单位）在时刻 k 的位移（向上为负） */
const waveY = (x: number): number => {
  const s = (x - x0) / dx;
  const phase = (Math.PI * k.value) / 2 - (Math.PI * s) / 4;
  return axisY - amp * Math.sin(phase);
};

/** 波前之后 = 尚未起振，仍在平衡位置 */
const ropeY = (x: number): number => (x <= frontX.value ? waveY(x) : axisY);

const activeRope = computed(() => {
  if (k.value < 1) return "";
  const count = Math.max(1, Math.round(frontX.value - x0));
  return Array.from({ length: count + 1 }, (_, i) => {
    const x = x0 + i;
    return `${x},${ropeY(x).toFixed(2)}`;
  }).join(" ");
});

const restRope = computed(() => {
  const start = k.value < 1 ? x0 : frontX.value;
  return Array.from({ length: 21 }, (_, i) => {
    const x = start + ((xEnd + 8 - start) * i) / 20;
    return `${x.toFixed(1)},${axisY}`;
  }).join(" ");
});

const particles = computed(() =>
  Array.from({ length: 16 }, (_, i) => {
    const x = x0 + i * dx;
    return {
      i,
      x,
      y: ropeY(x),
      started: i <= 2 * k.value && k.value >= 1,
    };
  }),
);

const markerY = computed(() => ropeY(markerX));
</script>
