<!--
  P6 配图：n 匝线圈串联 —— 穿过每匝的磁通量相同，整个线圈的电动势是单匝的 n 倍。
  线圈用共享 Solenoid（轴水平、一条连续螺旋线；4 匝整数 ⇒ 两端都在上端 (77,40) / (149,40)）。
-->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg" class="mtc-svg w-full" role="img" aria-label="四匝串联线圈，穿过每匝的磁通量相同">
    <defs>
      <linearGradient :id="`mtc-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient :id="`mtc-${uid}-warm`" cx="47%" cy="46%" r="55%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <filter :id="`mtc-${uid}-coil`" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="170">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="var(--c-accent)" flood-opacity="0.55" />
      </filter>
      <filter :id="`mtc-${uid}-flux`" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="170">
        <feDropShadow dx="0" dy="0" stdDeviation="1.5" flood-color="#fbbf24" flood-opacity="0.75" />
      </filter>
    </defs>
    <rect x="1" y="1" width="238" height="168" rx="16" :fill="`url(#mtc-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="1" y="1" width="238" height="168" rx="16" :fill="`url(#mtc-${uid}-warm)`" />
    <!-- 磁通量方向 -->
    <line x1="28" y1="80" x2="190" y2="80" stroke="var(--c-text-dim)" stroke-opacity="0.25" stroke-width="7" stroke-linecap="round" />
    <line x1="28" y1="80" x2="190" y2="80" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="6 5" />
    <g :filter="`url(#mtc-${uid}-flux)`">
      <CourseArrow :from="{ x: 190, y: 80 }" :to="{ x: 216, y: 80 }" stroke="var(--c-accent)" :stroke-width="1.8" />
    </g>
    <text x="202" y="69" text-anchor="middle" font-family="KaTeX_Math, serif" font-style="italic" font-size="15" fill="var(--c-accent)">Φ</text>
    <!-- 线圈：4 匝（共享 Solenoid，连续螺旋线） -->
    <g :filter="`url(#mtc-${uid}-coil)`">
      <Solenoid :x="113" :y="80" :length="72" :radius="40" :turns="4" direction="cw" :phase="0" :line-width="3" :back-opacity="0.35" />
    </g>
    <text x="113" y="145" text-anchor="middle" font-size="14" fill="var(--c-text)">
      <tspan font-family="KaTeX_Math, serif" font-style="italic" font-size="17" fill="var(--c-accent)">n</tspan>
      <tspan dx="2">匝</tspan>
    </text>
    <text x="120" y="162" text-anchor="middle" font-size="11.5" fill="var(--c-text-dim)">每匝磁通量相同</text>
  </svg>
</template>
