<!--
  P8：导线切割磁感线，E = Blv 的几何推导。
  step 1 = 初位置；step 2 = 末位置（虚线）与位移 vΔt；step 3 = 扫过的面积 ΔS。
  磁场垂直纸面向里（FieldDots 阵列已标清方向，不再加图例）。
-->
<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{
  /** 1 = 出现末位置与位移；2 = 出现扫过的面积 ΔS */
  step?: number;
}>();
const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" class="w-full" role="img" aria-label="导体棒切割磁感线扫过面积的几何推导">
    <defs>
      <linearGradient :id="`cds-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#15233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient :id="`cds-${uid}-warm`" cx="54%" cy="50%" r="52%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.1" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <pattern :id="`cds-${uid}-grid`" width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M 26 0 H 0 V 26" fill="none" stroke="#80a4d8" stroke-opacity="0.08" stroke-width="1" />
      </pattern>
      <linearGradient :id="`cds-${uid}-rail`" gradientUnits="userSpaceOnUse" x1="0" y1="48" x2="0" y2="270">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="50%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient :id="`cds-${uid}-rod`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="35%" stop-color="var(--c-accent)" />
        <stop offset="70%" stop-color="#d97706" />
        <stop offset="100%" stop-color="#fbbf24" />
      </linearGradient>
      <linearGradient :id="`cds-${uid}-area`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.2" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.06" />
      </linearGradient>
      <filter :id="`cds-${uid}-metal`" filterUnits="userSpaceOnUse" x="0" y="0" width="520" height="300">
        <feDropShadow dx="0" dy="0" stdDeviation="1.6" flood-color="#93c5fd" flood-opacity="0.38" />
      </filter>
      <filter :id="`cds-${uid}-gold`" filterUnits="userSpaceOnUse" x="0" y="0" width="520" height="300">
        <feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="var(--c-accent)" flood-opacity="0.7" />
      </filter>
      <filter :id="`cds-${uid}-blue`" filterUnits="userSpaceOnUse" x="0" y="0" width="520" height="300">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="var(--c-velocity)" flood-opacity="0.7" />
      </filter>
    </defs>
    <rect x="1" y="1" width="518" height="298" rx="18" :fill="`url(#cds-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="1" y="1" width="518" height="298" rx="18" :fill="`url(#cds-${uid}-grid)`" />
    <rect x="1" y="1" width="518" height="298" rx="18" :fill="`url(#cds-${uid}-warm)`" />
    <!-- 匀强磁场（在导轨底层之上、面积标注之下） -->
    <FieldDots :x="150" :y="100" :cols="8" :rows="4" :spacing="40" dir="in" />
    <!-- 导轨、左端电阻 -->
    <g fill="none" stroke="#94a3b8" stroke-opacity="0.18" stroke-width="9" stroke-linecap="round">
      <path d="M 230 80 H 120 V 136" />
      <path d="M 120 184 V 240 H 230" />
      <path d="M 230 80 H 470" />
      <path d="M 230 240 H 470" />
    </g>
    <g fill="none" :stroke="`url(#cds-${uid}-rail)`" stroke-width="3.2" stroke-linecap="round" :filter="`url(#cds-${uid}-metal)`">
      <path d="M 230 80 H 120 V 136" />
      <path d="M 120 184 V 240 H 230" />
      <path d="M 230 80 H 470" />
      <path d="M 230 240 H 470" />
    </g>
    <CircuitResistor :x="120" :y="160" orientation="vertical" label="R" />
    <!-- 扫过的面积 -->
    <rect
      v-if="step >= 2"
      x="230"
      y="80"
      width="110"
      height="160"
      :fill="`url(#cds-${uid}-area)`"
      stroke="var(--c-accent)"
      stroke-opacity="0.45"
      stroke-width="1.2"
      stroke-dasharray="5 4"
    />
    <text
      v-if="step >= 2"
      x="285"
      y="166"
      text-anchor="middle"
      font-family="KaTeX_Math, serif"
      font-style="italic"
      font-size="20"
      fill="var(--c-accent)"
      :filter="`url(#cds-${uid}-gold)`"
    >
      ΔS
    </text>
    <!-- 末位置（虚线棒） -->
    <template v-if="step >= 1">
      <line x1="340" y1="80" x2="340" y2="240" stroke="var(--c-accent)" stroke-opacity="0.18" stroke-width="12" stroke-linecap="round" />
      <line x1="340" y1="80" x2="340" y2="240" stroke="var(--c-accent)" stroke-width="4" stroke-dasharray="9 6" stroke-linecap="round" opacity="0.9" />
      <text x="348" y="74" font-size="13" fill="var(--c-text-dim)">M₁N₁</text>
    </template>
    <!-- 初位置导体棒 -->
    <line x1="230" y1="80" x2="230" y2="240" stroke="var(--c-accent)" stroke-opacity="0.26" stroke-width="14" stroke-linecap="round" />
    <line x1="230" y1="80" x2="230" y2="240" :stroke="`url(#cds-${uid}-rod)`" stroke-width="5.4" stroke-linecap="round" :filter="`url(#cds-${uid}-gold)`" />
    <text x="222" y="74" text-anchor="end" font-size="13" fill="var(--c-text-dim)">MN</text>
    <!-- 速度 -->
    <g :filter="`url(#cds-${uid}-blue)`">
      <CourseArrow :from="{ x: 238, y: 54 }" :to="{ x: 332, y: 54 }" stroke="var(--c-velocity)" :stroke-width="2.8" />
    </g>
    <text x="342" y="60" font-family="KaTeX_Math, serif" font-style="italic" font-size="18" fill="var(--c-velocity)">v</text>
    <!-- 位移 vΔt -->
    <g v-if="step >= 1" stroke="var(--c-text-dim)" stroke-width="1.2">
      <line x1="230" y1="272" x2="340" y2="272" />
      <line x1="230" y1="266" x2="230" y2="278" />
      <line x1="340" y1="266" x2="340" y2="278" />
    </g>
    <text v-if="step >= 1" x="285" y="292" text-anchor="middle" font-family="KaTeX_Math, serif" font-style="italic" font-size="16" fill="var(--c-text-dim)">
      vΔt
    </text>
    <!-- 棒长 l -->
    <g stroke="var(--c-text-dim)" stroke-width="1.2">
      <line x1="206" y1="80" x2="206" y2="240" />
      <line x1="200" y1="80" x2="212" y2="80" />
      <line x1="200" y1="240" x2="212" y2="240" />
    </g>
    <text x="198" y="164" text-anchor="end" font-family="KaTeX_Math, serif" font-style="italic" font-size="17" fill="var(--c-text-dim)">l</text>
  </svg>
</template>
