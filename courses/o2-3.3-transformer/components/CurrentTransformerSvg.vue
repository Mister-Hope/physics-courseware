<!--
  第二课时：电流互感器的接法 —— 高压线本身穿过铁芯，就是只有 1 匝的原线圈（串联在电路中）；
  副线圈（匝数多）绕在铁芯下柱上，接电流表。副线圈电流远小于原线圈，把大电流变成小电流后再测量。
-->
<script setup lang="ts">
import { computed } from "vue";

/** 副线圈：绕在铁芯下柱（y = 160），3 个半圆向下鼓，两端引线向下接电流表 */
const secondary = computed(() => {
  const r = 10;
  let d = "M 90 160";
  for (let i = 0; i < 3; i += 1) d += ` A ${r} ${r} 0 0 1 ${90 + (i + 1) * 2 * r} 160`;
  return d;
});
</script>

<template>
  <svg viewBox="10 26 240 192" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 铁芯：闭合矩形环 -->
    <rect x="60" y="50" width="120" height="110" fill="none" stroke="var(--c-text-dim)" stroke-width="2.2" />
    <rect x="76" y="66" width="88" height="78" fill="none" stroke="var(--c-text-dim)" stroke-width="2.2" />

    <!-- 高压线连续穿过铁芯窗口：这 1 匝就是原线圈（串联） -->
    <path d="M 16 105 H 244" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <text x="16" y="96" font-size="12" fill="var(--c-text-dim)">高压线</text>

    <!-- 副线圈：接电流表 -->
    <path :d="secondary" fill="none" stroke="var(--c-physics)" stroke-width="2.4" stroke-linejoin="round" />
    <path d="M 90 160 V 196 H 106 M 134 196 H 150 V 160" fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linejoin="round" />
    <CircuitMeter :x="120" :y="196" kind="a" :r="14" color="var(--c-physics)" />

    <text x="166" y="188" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">2</tspan>
    </text>
    <text x="120" y="38" text-anchor="middle" font-size="12" fill="var(--c-accent-2)">原线圈：只有 1 匝</text>
  </svg>
</template>
