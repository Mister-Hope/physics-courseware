<!-- 第 5 页：横波。绳上质点上下振动（蓝色竖直箭头），波向右传播（蓝色水平虚线箭头）；
     二者方向相互垂直。step=1 显示两个方向，step=2 再标出波峰、波谷。 -->
<template>
  <svg viewBox="0 0 860 268" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="o131-transverse" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f5d68d" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b8782b" />
      </linearGradient>
    </defs>
    <line :x1="x0 - 14" :y1="axisY" :x2="x1 + 14" :y2="axisY" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="6 6" opacity="0.4" />
    <polyline :points="curve" fill="none" stroke="#e2a846" stroke-width="12" stroke-linecap="round" opacity="0.09" />
    <polyline :points="curve" fill="none" stroke="url(#o131-transverse)" stroke-width="4.4" stroke-linecap="round" />
    <polyline :points="curve" fill="none" stroke="#fff3d1" stroke-width="1.1" stroke-linecap="round" opacity="0.3" transform="translate(0 -1.5)" />
    <line :x1="xMain" y1="62" :x2="xMain" :y2="axisY + amp + 26" stroke="#93c5fd" stroke-width="1.1" stroke-dasharray="4 6" opacity="0.24" />
    <circle
      v-for="(p, idx) in dots"
      :key="idx"
      :cx="p.x"
      :cy="p.y"
      :r="p.main ? 7 : 5"
      :fill="p.main ? 'var(--c-velocity)' : 'var(--c-physics)'"
      :stroke="p.main ? '#0f1425' : 'none'"
      :stroke-width="p.main ? 1.6 : 0"
    />
    <circle
      v-for="(p, idx) in dots"
      :key="`shine-${idx}`"
      :cx="p.x - 1.2"
      :cy="p.y - 1.3"
      :r="p.main ? 2 : 1.2"
      fill="#fff"
      :opacity="p.main ? 0.6 : 0.32"
    />

    <!-- 点击 1：振动方向 与 传播方向 -->
    <g v-show="step >= 1">
      <CourseArrow :from="{ x: xMain, y: axisY - 10 }" :to="{ x: xMain, y: axisY - 66 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="11" />
      <CourseArrow :from="{ x: xMain, y: axisY + 10 }" :to="{ x: xMain, y: axisY + 66 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="11" />
      <text :x="xMain" y="46" text-anchor="middle" font-family="Nunito Sans, system-ui, sans-serif" font-size="21" font-weight="600" fill="var(--c-physics)">
        振动方向
      </text>
      <CourseArrow :from="{ x: 560, y: 48 }" :to="{ x: 810, y: 48 }" stroke="var(--c-velocity)" :stroke-width="2.6" :dasharray="'9 6'" :head-size="12" />
      <text x="562" y="34" font-family="Nunito Sans, system-ui, sans-serif" font-size="21" font-weight="600" fill="var(--c-velocity)">传播方向</text>
    </g>

    <!-- 点击 2：波峰、波谷 -->
    <g v-show="step >= 2">
      <text
        :x="xCrest"
        :y="axisY - amp - 22"
        text-anchor="middle"
        font-family="Nunito Sans, system-ui, sans-serif"
        font-size="23"
        font-weight="700"
        fill="var(--c-accent-light)"
      >
        波峰
      </text>
      <text
        :x="xTrough"
        :y="axisY + amp + 38"
        text-anchor="middle"
        font-family="Nunito Sans, system-ui, sans-serif"
        font-size="23"
        font-weight="700"
        fill="var(--c-accent-light)"
      >
        波谷
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();

const axisY = 130;
const amp = 42;
const x0 = 62;
const x1 = 800;
const lambda = (x1 - x0) / 3;
const xMain = x0 + lambda;

const waveY = (x: number): number => axisY - amp * Math.sin((2 * Math.PI * (x - x0)) / lambda);

const curve = Array.from({ length: 321 }, (_, i) => {
  const x = x0 + ((x1 - x0) * i) / 320;
  return `${x.toFixed(1)},${waveY(x).toFixed(2)}`;
}).join(" ");

const dots = Array.from({ length: 25 }, (_, i) => {
  const x = x0 + (i * (x1 - x0)) / 24;
  return { x, y: waveY(x), main: i === 8 };
});

const xCrest = x0 + lambda / 4;
const xTrough = x0 + (3 * lambda) / 4;
</script>
