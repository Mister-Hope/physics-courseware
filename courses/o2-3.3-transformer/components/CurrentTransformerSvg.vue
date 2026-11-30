<!--
  第二课时：电流互感器的接法（按课本实物图画法）——火线（或零线）中的**这一根**导线
  绕在方形铁芯的上柱（原线圈，串联在交流电路中）；副线圈绕在同一下柱，接电流表，一端接地。
-->
<script setup lang="ts">
/** 方形铁芯：外框 60~~180 × 64~~146，环宽 14 */
const corePath = "M 60 64 H 180 V 146 H 60 Z M 74 78 H 166 V 132 H 74 Z";
/** 上柱中心线 71、下柱中心线 139 */
const barTop = 71;
const barBottom = 139;
const loopRx = 7;
const loopRy = 13;
/** 原线圈（那一根导线本身，绕成连续的几圈，两端就是接入电路的那根线）、副线圈 4 匝 */
const primaryTurns = [103, 117, 131];
const secondaryTurns = [96, 110, 124, 138];
const meterX = 117;
const meterY = 176;
const meterR = 14;
</script>

<template>
  <svg viewBox="0 0 240 196" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 铁芯 -->
    <path :d="corePath" fill-rule="evenodd" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linejoin="round" />

    <!-- 原线圈：只有一根导线，自己绕在铁芯上柱上，两端就是接入电路的那根线 -->
    <g fill="none" stroke="var(--c-accent-2)" stroke-width="2.2">
      <ellipse v-for="cx in primaryTurns" :key="`p${cx}`" :cx="cx" :cy="barTop" :rx="loopRx" :ry="loopRy" />
    </g>
    <path d="M 12 22 H 96 V 71 M 138 71 V 22 H 228" fill="none" stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <text x="12" y="15" font-size="12" fill="var(--c-text-dim)">火线（或零线）</text>

    <!-- 副线圈：绕在下柱，4 匝 -->
    <g fill="none" stroke="var(--c-physics)" stroke-width="2.2">
      <ellipse v-for="cx in secondaryTurns" :key="`s${cx}`" :cx="cx" :cy="barBottom" :rx="loopRx" :ry="loopRy" />
    </g>
    <!-- 副线圈两端接电流表，右端接地 -->
    <path
      d="M 89 139 V 176 H 103 M 131 176 H 145 V 139"
      fill="none"
      stroke="var(--c-physics)"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <CircuitMeter :x="meterX" :y="meterY" kind="a" :r="meterR" color="var(--c-physics)" />

    <!-- 接地 -->
    <path d="M 145 176 V 182" fill="none" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <path d="M 132 182 H 158 M 137 186 H 153 M 141 190 H 149" fill="none" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linecap="round" />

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
