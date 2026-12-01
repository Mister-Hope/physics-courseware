<!--
  第二课时 例 3：滑动变阻器滑片移动时的动态分析（原题图，2024·湖南浏阳一中月考）。
  原线圈接电压恒定的正弦交流电（a、b 两端，电流表 A 在干路）；副线圈接 R0，再串"变阻器上半段 + (变阻器下半段 ∥ R)"。
  图上只有试卷本来就有的东西，不含任何分析标注。
-->
<script setup lang="ts">
import CircuitTransformerPair from "./CircuitTransformerPair.vue";
</script>

<template>
  <svg viewBox="0 22 396 138" width="396" height="138" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 变压器 -->
    <CircuitTransformerPair :x="150" :y="98" :height="100" :turns="4" :left-top-x="98" :left-bottom-x="28" :right-top-x="193" :right-bottom-x="360" />

    <!-- 原线圈回路：a → A → 原线圈 → b -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 31 48 H 66" />
    </g>
    <CircuitMeter :x="82" :y="48" kind="a" />
    <circle cx="28" cy="48" r="3.4" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <circle cx="28" cy="148" r="3.4" fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6" />
    <text x="18" y="53" text-anchor="end" font-size="16" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">a</tspan>
    </text>
    <text x="18" y="153" text-anchor="end" font-size="16" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">b</tspan>
    </text>

    <!-- 副线圈：R0 -->
    <CircuitResistor :x="215" :y="48" :length="44" />
    <text x="215" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">0</tspan>
    </text>

    <!-- 副线圈回路：R0 → 节点 → 电压表 / 变阻器 -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 237 48 H 310" />
      <path d="M 258 48 V 72" />
      <path d="M 258 104 V 148" />
      <path d="M 310 48 V 56" />
      <path d="M 310 140 V 148" />
      <path d="M 334 94 H 360 V 106" />
      <path d="M 360 142 V 148" />
    </g>
    <CircuitMeter :x="258" :y="88" kind="v" />
    <CircuitRheostat :x="310" :y="98" orientation="vertical" :length="84" :thickness="16" :slider="0.45" />
    <CircuitResistor :x="360" :y="124" orientation="vertical" :length="36" />
    <circle cx="258" cy="48" r="3" fill="var(--c-text)" />
    <circle cx="258" cy="148" r="3" fill="var(--c-text)" />
    <circle cx="310" cy="148" r="3" fill="var(--c-text)" />

    <!-- 变阻器的 a、b 端与 3R 标记 -->
    <text x="324" y="56" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">a</tspan>
    </text>
    <text x="324" y="146" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">b</tspan>
    </text>
    <text x="296" y="104" text-anchor="end" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Main">3</tspan>
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
    </text>
    <text x="378" y="124" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
    </text>
  </svg>
</template>
