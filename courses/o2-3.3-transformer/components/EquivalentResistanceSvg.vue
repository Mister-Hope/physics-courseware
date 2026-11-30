<!--
  第二课时：等效电阻法 —— 把副线圈侧的负载"折算"到原线圈侧。
  上：实际电路（电源 U、R1、变压器、副线圈侧负载 Rs）；
  下：等效电路（变压器整块换成一个接在原线圈两端的电阻 R′），R′ = (n1/n2)² · Rs。
-->
<script setup lang="ts">
import CircuitTransformerPair from "./CircuitTransformerPair.vue";
</script>

<template>
  <svg viewBox="0 8 318 240" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 上：实际电路 -->
    <CircuitTransformerPair :x="148" :y="80" :height="76" :turns="4" :left-top-x="100" :left-bottom-x="36" :right-top-x="212" :right-bottom-x="300" />
    <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 36 66 V 42 H 60" />
      <path d="M 36 94 V 118" />
      <path d="M 252 42 H 300 V 118" />
    </g>
    <circle cx="36" cy="80" r="14" fill="var(--c-surface-solid)" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <path d="M 28 80 q 4 -6 8 0 t 8 0" fill="none" stroke="var(--c-accent)" stroke-width="1.9" stroke-linecap="round" />
    <CircuitResistor :x="80" :y="42" :length="40" />
    <CircuitResistor :x="232" :y="42" :length="40" />
    <text x="16" y="85" text-anchor="end" font-size="13" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
    </text>
    <text x="80" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="232" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Math" font-style="italic">s</tspan>
    </text>

    <!-- 折算箭头 -->
    <CourseArrow :from="{ x: 262, y: 122 }" :to="{ x: 262, y: 154 }" stroke="var(--c-physics)" stroke-width="1.6" stroke-dasharray="5 4" />

    <!-- 下：等效电路 -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 36 182 V 158 H 60" />
      <path d="M 100 158 H 204" />
      <path d="M 260 158 H 300 V 234 H 36 V 210" />
    </g>
    <circle cx="36" cy="196" r="14" fill="var(--c-surface-solid)" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <path d="M 28 196 q 4 -6 8 0 t 8 0" fill="none" stroke="var(--c-accent)" stroke-width="1.9" stroke-linecap="round" />
    <CircuitResistor :x="80" :y="158" :length="40" />
    <CircuitResistor :x="232" :y="158" :length="56" color="var(--c-physics)" />
    <text x="16" y="201" text-anchor="end" font-size="13" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
    </text>
    <text x="80" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="232" y="146" text-anchor="middle" font-size="13" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
      <tspan>′</tspan>
    </text>
  </svg>
</template>
