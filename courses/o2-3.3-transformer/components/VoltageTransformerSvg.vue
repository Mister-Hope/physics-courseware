<!--
  第二课时：电压互感器的接法（按课本实物图画法）——原线圈绕在方形铁芯的上柱，
  两端分别接到火线与零线（并联）；副线圈绕在同一个铁芯的下柱，接电压表，一端接地。
-->
<script setup lang="ts">
/** 方形铁芯：外框 60~~180 × 64~~146，环宽 14 */
const corePath = "M 60 64 H 180 V 146 H 60 Z M 74 78 H 166 V 132 H 74 Z";
/** 上柱中心线 71、下柱中心线 139；每个线圈画成一个绕在铁芯柱上的闭合环 */
const barTop = 71;
const barBottom = 139;
const loopRx = 7;
const loopRy = 13;
/** 原、副线圈各 4 匝，沿铁芯柱均匀排开（最左缘 x=89、最右缘 x=145） */
const turns = [96, 110, 124, 138];
/** 电压表圆心与半径 */
const meterX = 117;
const meterY = 176;
const meterR = 14;
</script>

<template>
  <svg viewBox="0 0 240 196" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 火线与零线 -->
    <path d="M 12 22 H 228 M 12 42 H 228" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <text x="12" y="15" font-size="12" fill="var(--c-text-dim)">火线</text>
    <text x="12" y="58" font-size="12" fill="var(--c-text-dim)">零线</text>

    <!-- 铁芯 -->
    <path :d="corePath" fill-rule="evenodd" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linejoin="round" />

    <!-- 原线圈：绕在上柱，4 匝 -->
    <g fill="none" stroke="var(--c-accent-2)" stroke-width="2.2">
      <ellipse v-for="cx in turns" :key="`p${cx}`" :cx="cx" :cy="barTop" :rx="loopRx" :ry="loopRy" />
    </g>
    <!-- 原线圈两端：一端接火线，一端接零线 -->
    <path d="M 89 71 V 22 M 145 71 V 42" fill="none" stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round" />
    <circle cx="89" cy="22" r="3.4" fill="var(--c-accent-2)" />
    <circle cx="145" cy="42" r="3.4" fill="var(--c-accent-2)" />

    <!-- 副线圈：绕在下柱，4 匝 -->
    <g fill="none" stroke="var(--c-physics)" stroke-width="2.2">
      <ellipse v-for="cx in turns" :key="`s${cx}`" :cx="cx" :cy="barBottom" :rx="loopRx" :ry="loopRy" />
    </g>
    <!-- 副线圈两端接电压表，左端接地 -->
    <path
      d="M 89 139 V 176 H 103 M 131 176 H 145 V 139"
      fill="none"
      stroke="var(--c-physics)"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <CircuitMeter :x="meterX" :y="meterY" kind="v" :r="meterR" color="var(--c-physics)" />

    <!-- 接地 -->
    <path d="M 89 176 V 182" fill="none" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <path d="M 76 182 H 102 M 81 186 H 97 M 85 190 H 93" fill="none" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linecap="round" />

    <!-- 匝数标注 -->
    <text x="186" y="74" font-size="14" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="186" y="144" font-size="14" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">2</tspan>
    </text>
  </svg>
</template>
