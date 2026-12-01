<!--
  第二课时 例 4：在原线圈回路里再串一个定值电阻 R1 之后的动态分析（新编题）。
  U = 36 V 恒定；R1 串在原线圈回路中，电压表 V 量原线圈两端 U1、电流表 A 量原线圈电流 I1；
  副线圈接 R0，再串"变阻器 R2 上半段 + (R2 下半段 ∥ R)"。
-->
<script setup lang="ts">
import CircuitTransformerPair from "./CircuitTransformerPair.vue";
</script>

<template>
  <svg viewBox="16 22 414 138" width="414" height="138" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 变压器 -->
    <CircuitTransformerPair :x="230" :y="98" :height="100" :turns="4" :left-top-x="162" :left-bottom-x="56" :right-top-x="278" :right-bottom-x="390" />

    <!-- 原线圈回路：电源 → R1 → A → 原线圈 -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 56 82 V 48 H 78" />
      <path d="M 122 48 H 130" />
      <path d="M 56 114 V 148 H 214" />
      <path d="M 190 48 V 79" />
      <path d="M 190 111 V 148" />
    </g>
    <circle cx="56" cy="98" r="16" fill="var(--c-surface-solid)" stroke="var(--c-accent-2)" stroke-width="2" />
    <path d="M 47 98 q 4.5 -7 9 0 t 9 0" fill="none" stroke="var(--c-accent)" stroke-width="2.1" stroke-linecap="round" />
    <CircuitResistor :x="100" :y="48" :length="44" />
    <CircuitMeter :x="146" :y="48" kind="a" />
    <CircuitMeter :x="190" :y="95" kind="v" />
    <circle cx="190" cy="48" r="3" fill="var(--c-text)" />
    <circle cx="190" cy="148" r="3" fill="var(--c-text)" />
    <text x="56" y="141" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan font-family="KaTeX_Main"> = 36 V</tspan>
    </text>

    <!-- 副线圈：R0 + 变阻器 + R -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 322 48 H 340" />
      <path d="M 340 48 V 56" />
      <path d="M 340 140 V 148" />
      <path d="M 364 94 H 390 V 106" />
      <path d="M 390 142 V 148" />
    </g>
    <CircuitResistor :x="300" :y="48" :length="44" />
    <CircuitRheostat :x="340" :y="98" orientation="vertical" :length="84" :thickness="16" :slider="0.45" />
    <CircuitResistor :x="390" :y="124" orientation="vertical" :length="36" />
    <circle cx="340" cy="148" r="3" fill="var(--c-text)" />

    <text x="100" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="300" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">0</tspan>
    </text>
    <text x="354" y="56" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">a</tspan>
    </text>
    <text x="354" y="146" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">b</tspan>
    </text>
    <text x="326" y="104" text-anchor="end" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">2</tspan>
    </text>
    <text x="404" y="124" font-size="15" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
    </text>
  </svg>
</template>
