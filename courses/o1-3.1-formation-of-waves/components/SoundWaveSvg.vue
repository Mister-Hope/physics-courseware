<!-- 第 7 页：声波是纵波。音叉叉股左右振动，压缩/拉伸邻近空气；
     空气分子（这里画成一行行小圆点）只沿水平方向振动，密部、疏部向右传播。
     列位置 x_k = 250 + 22k + 10·sin(2πk/10) 由疏密调制得到。 -->
<template>
  <svg viewBox="0 18 860 234" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="o131-fork" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a76624" />
        <stop offset="0.45" stop-color="#f3c66f" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#8d5720" />
      </linearGradient>
      <linearGradient id="o131-air" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.09" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.015" />
      </linearGradient>
      <radialGradient id="o131-molecule" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.35" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
    </defs>
    <!-- 音叉 -->
    <path d="M 72 70 V 122 Q 72 144 93 144 Q 114 144 114 122 V 70" fill="none" stroke="#e2a846" stroke-width="14" stroke-linecap="round" opacity="0.1" />
    <path d="M 72 70 V 122 Q 72 144 93 144 Q 114 144 114 122 V 70" fill="none" stroke="url(#o131-fork)" stroke-width="10" stroke-linecap="round" />
    <path d="M 69.5 73 V 121 M 111.5 73 V 121" fill="none" stroke="#fff4d6" stroke-width="1.8" stroke-linecap="round" opacity="0.55" />
    <line x1="93" y1="144" x2="93" y2="196" stroke="#e2a846" stroke-width="13" stroke-linecap="round" opacity="0.1" />
    <line x1="93" y1="144" x2="93" y2="196" stroke="url(#o131-fork)" stroke-width="9" stroke-linecap="round" />
    <line x1="90.5" y1="148" x2="90.5" y2="193" stroke="#fff4d6" stroke-width="1.6" stroke-linecap="round" opacity="0.5" />
    <rect x="69" y="196" width="48" height="12" rx="6" fill="#8d5720" stroke="#f3c66f" stroke-width="1.2" />
    <line x1="75" y1="199" x2="111" y2="199" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="0.38" />
    <text x="93" y="246" text-anchor="middle" font-family="Nunito Sans, system-ui, sans-serif" font-size="21" fill="var(--c-accent-light)" font-weight="600">
      音叉
    </text>

    <!-- 空气区域 -->
    <rect x="210" y="74" width="632" height="126" rx="18" fill="url(#o131-air)" stroke="#64748b" stroke-width="1.4" />
    <text x="828" y="218" text-anchor="end" font-family="Nunito Sans, system-ui, sans-serif" font-size="19" fill="var(--c-text-dim)">空气</text>

    <!-- 空气分子：同一列的 5 个点一起左右移动 -->
    <g opacity="0.9">
      <template v-for="(c, ci) in columns" :key="ci">
        <circle v-for="y in rows" :key="y" :cx="c.x" :cy="y" r="4.3" fill="url(#o131-molecule)" />
      </template>
    </g>

    <!-- 密部 / 疏部 -->
    <text
      :x="denseX"
      y="238"
      text-anchor="middle"
      font-family="Nunito Sans, system-ui, sans-serif"
      font-size="22"
      font-weight="700"
      fill="var(--c-accent-light)"
    >
      密部
    </text>
    <text
      :x="sparseX"
      y="238"
      text-anchor="middle"
      font-family="Nunito Sans, system-ui, sans-serif"
      font-size="22"
      font-weight="700"
      fill="var(--c-accent-light)"
    >
      疏部
    </text>
    <line :x1="denseX" y1="204" :x2="denseX" y2="216" stroke="var(--c-accent-light)" stroke-width="1.4" opacity="0.6" />
    <line :x1="sparseX" y1="204" :x2="sparseX" y2="216" stroke="var(--c-accent-light)" stroke-width="1.4" opacity="0.6" />

    <!-- 传播方向 -->
    <CourseArrow :from="{ x: 580, y: 48 }" :to="{ x: 812, y: 48 }" stroke="var(--c-velocity)" :stroke-width="2.6" :dasharray="'9 6'" :head-size="12" />
    <text x="580" y="32" font-family="Nunito Sans, system-ui, sans-serif" font-size="21" font-weight="600" fill="var(--c-velocity)">传播方向</text>
  </svg>
</template>

<script setup lang="ts">
const x0 = 250;
const spacing = 22;
const amp = 10;
const perWave = 10;
const count = 26;
const rows = [98, 119, 140, 161, 182];

const colX = (k: number): number => x0 + k * spacing + amp * Math.sin((2 * Math.PI * k) / perWave);

const columns = Array.from({ length: count }, (_, k) => ({ x: Number(colX(k).toFixed(2)) }));

const denseX = Math.round((colX(4) + colX(5)) / 2);
const sparseX = Math.round((colX(9) + colX(10)) / 2);
</script>
