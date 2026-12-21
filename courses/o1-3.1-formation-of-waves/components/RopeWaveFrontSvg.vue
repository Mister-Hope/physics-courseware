<!-- 第 4 页（教材 3.1 练习第 3 题）：以 P 为波源的横波沿绳向右传播，此刻刚好传到 Q。
     波形按 y = +A·sin(2π(x_Q − x)/λ) 逐点计算（y 向下为正，故 Q 左侧略低于平衡位置），
     P、Q 间距恰为 3λ：波刚传到 Q 时 Q 向下运动，P 此时也在平衡位置向下运动 —— 起振方向向下。
     step=0 只给题干本来就有的波形、P/Q 与传播方向；运动方向箭头在 step=1（Q）、step=2（P）才出现。 -->
<template>
  <svg viewBox="0 0 900 200" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 平衡位置 -->
    <line x1="34" :y1="axisY" x2="872" :y2="axisY" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="7 6" opacity="0.45" />

    <!-- 绳波（Q 右侧尚未起振，仍在平衡位置） -->
    <polyline :points="curve" fill="none" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round" />

    <!-- 质点 -->
    <circle v-for="(p, idx) in dots" :key="idx" :cx="p.x" :cy="p.y" r="4.2" fill="var(--c-physics)" />

    <!-- P、Q 两质点 -->
    <circle :cx="xP" :cy="axisY" r="7" fill="var(--c-accent-light)" stroke="#0f1425" stroke-width="1.6" />
    <circle :cx="xQ" :cy="axisY" r="7" fill="var(--c-accent-light)" stroke="#0f1425" stroke-width="1.6" />
    <text :x="xP" :y="axisY + 60" text-anchor="middle" font-family="KaTeX_Math, Georgia, serif" font-style="italic" font-size="27" fill="var(--c-accent-light)">
      P
    </text>
    <text :x="xQ" :y="axisY + 60" text-anchor="middle" font-family="KaTeX_Math, Georgia, serif" font-style="italic" font-size="27" fill="var(--c-accent-light)">
      Q
    </text>

    <!-- 传播方向（题干已知） -->
    <CourseArrow :from="{ x: 520, y: 36 }" :to="{ x: 760, y: 36 }" stroke="var(--c-velocity)" :stroke-width="2.6" :dasharray="'9 6'" :head-size="12" />
    <text x="522" y="23" font-family="Nunito Sans, system-ui, sans-serif" font-size="20" fill="var(--c-velocity)" font-weight="600">传播方向</text>

    <!-- 点击后：Q 的起振方向（向下） -->
    <g v-show="step >= 1">
      <CourseArrow :from="{ x: xQ + 34, y: axisY + 8 }" :to="{ x: xQ + 34, y: axisY + 58 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="11" />
      <text :x="xQ + 48" :y="axisY + 42" font-family="Nunito Sans, system-ui, sans-serif" font-size="20" fill="var(--c-physics)" font-weight="600">向下</text>
    </g>
    <!-- 再点击：P 的起振方向（向下） -->
    <g v-show="step >= 2">
      <CourseArrow
        :from="{ x: xP - 34, y: axisY + 8 }"
        :to="{ x: xP - 34, y: axisY + 58 }"
        stroke="var(--c-accent-light)"
        :stroke-width="2.8"
        :head-size="11"
      />
      <text
        :x="xP - 48"
        :y="axisY + 42"
        text-anchor="end"
        font-family="Nunito Sans, system-ui, sans-serif"
        font-size="20"
        fill="var(--c-accent-light)"
        font-weight="600"
      >
        向下
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();

const axisY = 122;
const amplitude = 38;
const xP = 82;
const xQ = 802;
const wavelength = (xQ - xP) / 3;

/** SVG 中 y 向下为正：Q 左侧波形在平衡位置下方，故 Q 接下来向下运动 */
const waveY = (x: number): number => axisY + amplitude * Math.sin((2 * Math.PI * (xQ - x)) / wavelength);

const curve = Array.from({ length: 261 }, (_, i) => {
  const x = xP + ((xQ - xP) * i) / 260;
  return `${x.toFixed(1)},${waveY(x).toFixed(2)}`;
}).join(" ");

/** 每隔 λ/8 放一个质点，P、Q 单独画大点 */
const dots = Array.from({ length: 23 }, (_, k) => {
  const x = xP + (k + 1) * (wavelength / 8);
  return { x, y: waveY(x) };
}).filter((p) => Math.abs(p.x - xQ) > 1);
</script>
