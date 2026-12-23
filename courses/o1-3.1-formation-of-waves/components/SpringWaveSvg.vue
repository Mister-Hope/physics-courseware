<!-- 第 6 页：纵波。弹簧圈按 x_k = x0 + k·d + A·sin(2πk/10) 排布，间距被调制成疏密相间；
     质点沿弹簧轴线左右振动，波向右传播 —— 两个方向在同一直线上。
     step=1 显示振动/传播方向，step=2 标出密部、疏部。 -->
<template>
  <svg viewBox="0 18 860 226" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="o131-coil" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe6a6" />
        <stop offset="0.48" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a76624" />
      </linearGradient>
    </defs>
    <line x1="46" :y1="axisY" x2="820" :y2="axisY" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="6 7" opacity="0.32" />
    <ellipse v-for="(c, idx) in coils" :key="`glow-${idx}`" :cx="c.x" :cy="axisY" rx="4.4" ry="33" fill="#e2a846" opacity="0.1" />
    <ellipse v-for="(c, idx) in coils" :key="idx" :cx="c.x" :cy="axisY" rx="4.4" ry="33" fill="none" stroke="url(#o131-coil)" stroke-width="3" />

    <!-- 点击 1：振动方向 与 传播方向 -->
    <g v-show="step >= 1">
      <CourseArrow :from="{ x: 82, y: 54 }" :to="{ x: 62, y: 54 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="11" />
      <CourseArrow :from="{ x: 82, y: 54 }" :to="{ x: 200, y: 54 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="11" />
      <text x="62" y="36" font-family="Nunito Sans, system-ui, sans-serif" font-size="21" font-weight="600" fill="var(--c-physics)">振动方向</text>
      <CourseArrow :from="{ x: 590, y: 54 }" :to="{ x: 812, y: 54 }" stroke="var(--c-velocity)" :stroke-width="2.6" :dasharray="'9 6'" :head-size="12" />
      <text x="590" y="36" font-family="Nunito Sans, system-ui, sans-serif" font-size="21" font-weight="600" fill="var(--c-velocity)">传播方向</text>
    </g>

    <!-- 点击 2：密部、疏部 -->
    <g v-show="step >= 2">
      <text
        :x="denseX"
        y="234"
        text-anchor="middle"
        font-family="Nunito Sans, system-ui, sans-serif"
        font-size="23"
        font-weight="700"
        fill="var(--c-accent-light)"
      >
        密部
      </text>
      <text
        :x="sparseX"
        y="234"
        text-anchor="middle"
        font-family="Nunito Sans, system-ui, sans-serif"
        font-size="23"
        font-weight="700"
        fill="var(--c-accent-light)"
      >
        疏部
      </text>
      <line :x1="denseX" y1="190" :x2="denseX" y2="206" stroke="var(--c-accent-light)" stroke-width="1.4" opacity="0.6" />
      <line :x1="sparseX" y1="190" :x2="sparseX" y2="206" stroke="var(--c-accent-light)" stroke-width="1.4" opacity="0.6" />
    </g>
  </svg>
</template>

<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();

const axisY = 148;
const x0 = 78;
const d = 28;
const amp = 28;
const perWave = 10;
const count = 25;

const coilX = (k: number): number => x0 + k * d + amp * Math.sin((2 * Math.PI * k) / perWave);

const coils = Array.from({ length: count }, (_, k) => ({ x: coilX(k) }));

/** 最密处取 k≈5 附近（相邻间距最小）；最疏处取 k≈0–1 附近 */
const denseX = Math.round((coilX(5) + coilX(6)) / 2);
const sparseX = Math.round((coilX(0) + coilX(1)) / 2);
</script>
