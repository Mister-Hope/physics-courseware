<!--
  P10：感应电动势的微观来源。
  导线（竖直）以 v 向右运动，磁场垂直纸面向里；按正电荷分析：
  1 = 自由电荷随棒运动；2 = 洛伦兹力使正电荷向上、负电荷向下；3 = 两端堆积、棒内出现电场，
  直到电场力与洛伦兹力平衡，两端电势差稳定。
-->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const { step = 0 } = defineProps<{
  /** 1 = 电荷随棒运动；2 = 洛伦兹力；3 = 堆积与内电场 */
  step?: number;
}>();

/** 棒内三个自由电荷的纵坐标 */
const CHARGE_Y = [110, 160, 210];
</script>

<template>
  <svg viewBox="0 0 540 330" xmlns="http://www.w3.org/2000/svg" class="w-full">
    <defs>
      <linearGradient :id="`cs-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#15233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient :id="`cs-${uid}-warm`" cx="50%" cy="50%" r="52%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.12" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`cs-${uid}-rod`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="28%" stop-color="#f1f5f9" />
        <stop offset="55%" stop-color="#94a3b8" />
        <stop offset="78%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <radialGradient :id="`cs-${uid}-plus`" cx="35%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#fecaca" />
        <stop offset="45%" stop-color="#f87171" />
        <stop offset="100%" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient :id="`cs-${uid}-minus`" cx="35%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#dbeafe" />
        <stop offset="45%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#1d4ed8" />
      </radialGradient>
      <filter :id="`cs-${uid}-red`" filterUnits="userSpaceOnUse" x="0" y="0" width="540" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="var(--c-danger)" flood-opacity="0.8" />
      </filter>
      <filter :id="`cs-${uid}-blue`" filterUnits="userSpaceOnUse" x="0" y="0" width="540" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="var(--c-velocity)" flood-opacity="0.72" />
      </filter>
      <filter :id="`cs-${uid}-teal`" filterUnits="userSpaceOnUse" x="0" y="0" width="540" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="var(--c-physics)" flood-opacity="0.7" />
      </filter>
      <filter :id="`cs-${uid}-metal`" filterUnits="userSpaceOnUse" x="0" y="0" width="540" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="1.6" flood-color="#bfdbfe" flood-opacity="0.42" />
      </filter>
    </defs>
    <rect x="1" y="1" width="538" height="328" rx="18" :fill="`url(#cs-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="1" y="1" width="538" height="328" rx="18" :fill="`url(#cs-${uid}-warm)`" />
    <!-- 匀强磁场：垂直纸面向里 -->
    <FieldDots :x="80" :y="95" :cols="8" :rows="4" :spacing="48" :opacity="0.58" dir="in" />

    <!-- 棒内电场（先画，压在电荷下面） -->
    <g v-if="step >= 2">
      <line x1="232" y1="70" x2="232" y2="270" stroke="var(--c-physics)" stroke-opacity="0.16" stroke-width="10" stroke-linecap="round" />
      <g :filter="`url(#cs-${uid}-teal)`">
        <CourseArrow :from="{ x: 232, y: 70 }" :to="{ x: 232, y: 270 }" stroke="var(--c-physics)" :stroke-width="2.6" />
      </g>
      <text x="266" y="252" font-family="KaTeX_Math, serif" font-style="italic" font-size="17" fill="var(--c-physics)">
        E
        <tspan dy="4" font-size="11">电</tspan>
      </text>
    </g>

    <!-- 导线：竖直 -->
    <rect x="224" y="51" width="40" height="238" rx="8" fill="var(--c-text)" opacity="0.12" />
    <rect
      x="228"
      y="55"
      width="32"
      height="230"
      rx="4"
      :fill="`url(#cs-${uid}-rod)`"
      fill-opacity="0.25"
      stroke="#cbd5e1"
      stroke-width="1.6"
      :filter="`url(#cs-${uid}-metal)`"
    />
    <line x1="233" y1="61" x2="233" y2="279" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round" />

    <!-- 运动方向 -->
    <line x1="266" y1="165" x2="400" y2="165" stroke="var(--c-velocity)" stroke-opacity="0.2" stroke-width="11" stroke-linecap="round" />
    <g :filter="`url(#cs-${uid}-blue)`">
      <CourseArrow :from="{ x: 266, y: 165 }" :to="{ x: 400, y: 165 }" stroke="var(--c-velocity)" :stroke-width="3" />
    </g>
    <text x="410" y="172" font-family="KaTeX_Math, serif" font-style="italic" font-size="19" fill="var(--c-velocity)">v</text>

    <!-- 棒内自由电荷（按正电荷分析） -->
    <g v-for="(y, i) in CHARGE_Y" :key="i">
      <circle cx="244" :cy="y" r="12" fill="var(--c-danger)" opacity="0.2" />
      <circle cx="244" :cy="y" r="6.4" :fill="`url(#cs-${uid}-plus)`" stroke="#fecaca" stroke-width="0.8" :filter="`url(#cs-${uid}-red)`" />
      <text x="244" :y="y + 4" text-anchor="middle" font-family="KaTeX_Main, serif" font-size="10" fill="#fff">+</text>

      <!-- 洛伦兹力：向上 -->
      <g v-if="step >= 1" :filter="`url(#cs-${uid}-red)`">
        <CourseArrow :from="{ x: 244, y: y - 10 }" :to="{ x: 244, y: y - 34 }" stroke="var(--c-danger)" :stroke-width="2.2" />
      </g>
    </g>

    <text v-if="step >= 1" x="272" y="86" font-family="KaTeX_Math, serif" font-style="italic" font-size="17" fill="var(--c-danger)">
      F
      <tspan dy="4" font-size="11">洛</tspan>
    </text>

    <!-- 两端堆积的电荷 -->
    <g v-if="step >= 2">
      <g v-for="(x, i) in [230, 244, 258]" :key="'p' + i">
        <circle :cx="x" cy="46" r="12" fill="var(--c-danger)" opacity="0.22" />
        <circle :cx="x" cy="46" r="7.2" :fill="`url(#cs-${uid}-plus)`" stroke="#fecaca" stroke-width="0.8" :filter="`url(#cs-${uid}-red)`" />
        <text :x="x" y="50" text-anchor="middle" font-family="KaTeX_Main, serif" font-size="11" fill="#fff">+</text>
      </g>
      <g v-for="(x, i) in [230, 244, 258]" :key="'n' + i">
        <circle :cx="x" cy="296" r="12" fill="var(--c-velocity)" opacity="0.22" />
        <circle :cx="x" cy="296" r="7.2" :fill="`url(#cs-${uid}-minus)`" stroke="#bfdbfe" stroke-width="0.8" :filter="`url(#cs-${uid}-blue)`" />
        <text :x="x" y="300" text-anchor="middle" font-family="KaTeX_Main, serif" font-size="11" fill="#fff">−</text>
      </g>
    </g>

    <!-- 两端电势差 U -->
    <g v-if="step >= 2" stroke="var(--c-text-dim)" stroke-width="1.2">
      <line x1="206" y1="55" x2="206" y2="285" />
      <line x1="200" y1="55" x2="212" y2="55" />
      <line x1="200" y1="285" x2="212" y2="285" />
    </g>
    <text v-if="step >= 2" x="198" y="175" text-anchor="end" font-family="KaTeX_Math, serif" font-style="italic" font-size="18" fill="var(--c-text-dim)">
      U
    </text>

    <!-- 教材口径：按正电荷分析 -->
    <text x="270" y="322" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">按正电荷分析</text>
  </svg>
</template>
