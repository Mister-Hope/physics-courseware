<!--
  第 17 页（例 2）的题目图：水电站远距离输电原理图。
  发电厂 → 升压变压器 → 输电线（总电阻 R，V₁ 测升压输出、A₁ 测线电流）→ 降压变压器（V₂ 测降压输入、A₂ 测线电流）→ 用户。
  试卷上本来就有的东西（元件、电表、R），不含任何分析标注。
-->
<script setup lang="ts">
/** 上、下两根导线的高度与两线中点 */
const RAIL_TOP = 48;
const RAIL_BOTTOM = 126;
const MID = (RAIL_TOP + RAIL_BOTTOM) / 2;
</script>

<template>
  <svg viewBox="0 0 536 170" width="536" height="170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 发电厂 / 用户 -->
    <rect x="8" y="48" width="76" height="78" rx="12" fill="rgb(255 255 255 / 6%)" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text x="46" y="92" text-anchor="middle" font-family="KaTeX_Main" font-size="13" fill="var(--c-text)">发电厂</text>
    <rect x="452" y="48" width="76" height="78" rx="12" fill="rgb(255 255 255 / 6%)" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text x="490" y="92" text-anchor="middle" font-family="KaTeX_Main" font-size="13" fill="var(--c-text)">用户</text>

    <!-- 升压变压器：左引线接发电厂，右引线接电表与电阻 -->
    <TransmissionCoilPair :x="120" :y="MID" :height="78" :turns="3" left-top-x="84" left-bottom-x="84" right-top-x="200" right-bottom-x="240" />

    <!-- 降压变压器 -->
    <TransmissionCoilPair :x="418" :y="MID" :height="78" :turns="3" right-top-x="452" right-bottom-x="452" />

    <!-- 输电线：上根 —— A₁ 到 A₂ 的一段 -->
    <path d="M 232 48 H 324" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <path d="M 356 48 H 401.36" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <!-- 输电线：下根，电阻 R 串在其中 -->
    <path d="M 284 126 H 401.36" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <CircuitResistor :x="262" :y="126" :length="44" label="R" label-color="var(--c-accent)" />

    <!-- V₁ 并联在升压输出端（跨接两根导线） -->
    <path d="M 172 48 V 71" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <path d="M 172 103 V 126" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <CircuitMeter :x="172" :y="MID" kind="v" />
    <text x="182" y="104" font-family="KaTeX_Main" font-size="13" fill="var(--c-text-dim)">1</text>

    <!-- V₂ 并联在降压输入端 -->
    <path d="M 374 48 V 71" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <path d="M 374 103 V 126" fill="none" stroke="var(--c-text)" stroke-width="1.8" />
    <CircuitMeter :x="374" :y="MID" kind="v" />
    <text x="384" y="104" font-family="KaTeX_Main" font-size="13" fill="var(--c-text-dim)">2</text>

    <!-- A₁、A₂ 串在输电线上 -->
    <CircuitMeter :x="216" :y="48" kind="a" fill="rgb(9 13 26)" />
    <text x="226" y="65" font-family="KaTeX_Main" font-size="13" fill="var(--c-text-dim)">1</text>
    <CircuitMeter :x="340" :y="48" kind="a" fill="rgb(9 13 26)" />
    <text x="350" y="65" font-family="KaTeX_Main" font-size="13" fill="var(--c-text-dim)">2</text>

    <!-- 并联支路与导线的接点 -->
    <circle cx="172" cy="48" r="2.4" fill="var(--c-text)" />
    <circle cx="172" cy="126" r="2.4" fill="var(--c-text)" />
    <circle cx="374" cy="48" r="2.4" fill="var(--c-text)" />
    <circle cx="374" cy="126" r="2.4" fill="var(--c-text)" />
  </svg>
</template>
