<!--
  第二课时：电压互感器的接法 —— 原线圈（匝数多）并联在两条高压输电线之间，副线圈（匝数少）接电压表。
  副线圈电压远小于原线圈，把高电压变成低电压后再测量。
-->
<script setup lang="ts">
import { computed } from "vue";

/** 原线圈：axis = 100，5 个半圆向右鼓；副线圈：axis = 136，4 个半圆向左鼓 */
const primary = computed(() => {
  const r = 10.8;
  let d = "M 30 56 L 100 56";
  for (let i = 0; i < 5; i += 1) d += ` A ${r} ${r} 0 0 1 100 ${56 + (i + 1) * 2 * r}`;
  return `${d} L 30 164`;
});

const secondary = computed(() => {
  const r = 9;
  let d = "M 200 76 L 136 76";
  for (let i = 0; i < 4; i += 1) d += ` A ${r} ${r} 0 0 0 136 ${76 + (i + 1) * 2 * r}`;
  return `${d} L 200 148`;
});
</script>

<template>
  <svg viewBox="10 26 240 176" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 两条高压输电线 -->
    <line x1="16" y1="44" x2="244" y2="44" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <line x1="16" y1="176" x2="244" y2="176" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round" />
    <text x="16" y="36" font-size="12" fill="var(--c-text-dim)">高压输电线</text>

    <!-- 铁芯 -->
    <line x1="114" y1="50" x2="114" y2="170" stroke="var(--c-text-dim)" stroke-width="2.2" />
    <line x1="118" y1="50" x2="118" y2="170" stroke="var(--c-text-dim)" stroke-width="2.2" />

    <!-- 原线圈：接在两条高压线之间（并联） -->
    <path d="M 30 56 V 44" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <path d="M 30 164 V 176" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <path :d="primary" fill="none" stroke="var(--c-accent-2)" stroke-width="2.4" stroke-linejoin="round" />

    <!-- 副线圈：接电压表 -->
    <path :d="secondary" fill="none" stroke="var(--c-physics)" stroke-width="2.4" stroke-linejoin="round" />
    <path d="M 200 76 V 98 M 200 126 V 148" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <CircuitMeter :x="200" :y="112" kind="v" :r="14" color="var(--c-physics)" />

    <circle cx="30" cy="44" r="3" fill="var(--c-text)" />
    <circle cx="30" cy="176" r="3" fill="var(--c-text)" />

    <text x="60" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="156" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">2</tspan>
    </text>
  </svg>
</template>
