<!--
  第 10 页：吊起的铝环与靠近 / 移开磁体。
  `mode="approach"` 磁体从右侧靠近（运动箭头向左），铝环受斥力向左；
  `mode="away"` 磁体向右移开，铝环受引力向右。
  条形磁体用共享 BarMagnet（左端 N 面向铝环）。
  图按 16px 体系绘制（viewBox 280×200）。
-->
<script setup lang="ts">
import { computed, useId } from "vue";

const uid = useId().replaceAll(":", "");

const { mode = "approach" } = defineProps<{
  /** 磁体靠近（Φ 增大）还是移开（Φ 减小） */
  mode?: "approach" | "away";
}>();

/** 磁体左端 x：靠近时更近，移开时退到右侧 */
const magnetX = computed<number>(() => (mode === "approach" ? 150 : 200));
</script>

<template>
  <svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" class="ring-svg">
    <defs>
      <linearGradient :id="`ring-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient :id="`ring-${uid}-warm`" cx="68%" cy="52%" r="48%">
        <stop offset="0%" stop-color="var(--c-danger)" stop-opacity="0.15" />
        <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`ring-${uid}-metal`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="35%" stop-color="#cbd5e1" />
        <stop offset="65%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#e2e8f0" />
      </linearGradient>
      <filter :id="`ring-${uid}-silver`" filterUnits="userSpaceOnUse" x="0" y="0" width="280" height="200">
        <feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="#bae6fd" flood-opacity="0.45" />
      </filter>
      <filter :id="`ring-${uid}-red`" filterUnits="userSpaceOnUse" x="0" y="0" width="280" height="200">
        <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="var(--c-danger)" flood-opacity="0.7" />
      </filter>
      <filter :id="`ring-${uid}-magnet`" filterUnits="userSpaceOnUse" x="0" y="0" width="280" height="200">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000000" flood-opacity="0.45" />
      </filter>
    </defs>
    <rect x="1" y="1" width="278" height="198" rx="18" :fill="`url(#ring-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="1" y="1" width="278" height="198" rx="18" :fill="`url(#ring-${uid}-warm)`" />
    <!-- 细线 -->
    <line x1="108" y1="10" x2="108" y2="54" stroke="var(--c-neutral-500)" stroke-width="1.8" />
    <circle cx="108" cy="11" r="3.2" fill="var(--c-neutral-400)" />
    <!-- 铝环 -->
    <ellipse cx="108" cy="104" rx="26" ry="50" fill="none" stroke="#bae6fd" stroke-opacity="0.18" stroke-width="10" :filter="`url(#ring-${uid}-silver)`" />
    <ellipse
      cx="108"
      cy="104"
      rx="26"
      ry="50"
      fill="var(--c-neutral-300)"
      fill-opacity="0.07"
      :stroke="`url(#ring-${uid}-metal)`"
      stroke-width="4.2"
      :filter="`url(#ring-${uid}-silver)`"
    />
    <ellipse cx="103" cy="104" rx="26" ry="50" fill="none" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.1" />
    <!-- 条形磁体：左端 N 面向铝环 -->
    <g :filter="`url(#ring-${uid}-magnet)`">
      <BarMagnet :x="magnetX + 35" :y="104" :length="70" :width="24" n-side="left" />
    </g>
    <!-- 磁体的运动方向 -->
    <g :filter="`url(#ring-${uid}-silver)`">
      <CourseArrow
        :from="{ x: mode === 'approach' ? 220 : 200, y: 78 }"
        :to="{ x: mode === 'approach' ? 166 : 254, y: 78 }"
        stroke="var(--c-text-dim)"
        :stroke-width="2.4"
        :head-size="8"
      />
    </g>
    <!-- 铝环受到的力：靠近时被推开、移开时被吸回 -->
    <g :filter="`url(#ring-${uid}-red)`">
      <CourseArrow
        :from="{ x: mode === 'approach' ? 76 : 146, y: 104 }"
        :to="{ x: mode === 'approach' ? 30 : 192, y: 104 }"
        stroke="var(--c-danger)"
        :stroke-width="3"
        :head-size="9"
      />
    </g>
    <text :x="mode === 'approach' ? 53 : 169" y="92" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-danger)">
      F
    </text>
  </svg>
</template>
