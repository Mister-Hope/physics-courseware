<!--
  第 12 页：导体棒切割磁感线（右手定则用图）。
  磁场垂直纸面向里（FieldDots），导体棒由虚线位置向右运动，
  回路中电流沿逆时针：棒中向上、上轨向左、左端向下、下轨向右。
  图按 16px 体系绘制（viewBox 340×205）。
-->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg viewBox="0 0 340 205" xmlns="http://www.w3.org/2000/svg" class="rhr-svg" role="img" aria-label="导体棒切割磁感线时的感应电流方向">
    <defs>
      <linearGradient :id="`rhr-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient :id="`rhr-${uid}-warm`" cx="60%" cy="48%" r="55%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.12" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`rhr-${uid}-rail`" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="160">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="50%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient :id="`rhr-${uid}-rod`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="35%" stop-color="#f8fafc" />
        <stop offset="65%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <filter :id="`rhr-${uid}-blue`" filterUnits="userSpaceOnUse" x="0" y="0" width="340" height="205">
        <feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="var(--c-velocity)" flood-opacity="0.65" />
      </filter>
      <filter :id="`rhr-${uid}-teal`" filterUnits="userSpaceOnUse" x="0" y="0" width="340" height="205">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="var(--c-physics)" flood-opacity="0.65" />
      </filter>
      <filter :id="`rhr-${uid}-metal`" filterUnits="userSpaceOnUse" x="0" y="0" width="340" height="205">
        <feDropShadow dx="0" dy="0" stdDeviation="1.6" flood-color="#7dd3fc" flood-opacity="0.35" />
      </filter>
    </defs>
    <rect x="1" y="1" width="338" height="203" rx="18" :fill="`url(#rhr-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="1" y="1" width="338" height="203" rx="18" :fill="`url(#rhr-${uid}-warm)`" />
    <!-- 磁场：垂直纸面向里 -->
    <FieldDots :x="40" :y="28" :cols="12" :rows="6" :spacing="24" :size="4" :opacity="0.58" />
    <!-- 导轨与左端 -->
    <g fill="none" stroke="var(--c-neutral-400)" stroke-opacity="0.25" stroke-width="9" stroke-linecap="round">
      <path d="M 60 58 H 255" />
      <path d="M 60 142 H 255" />
      <path d="M 60 58 V 142" />
    </g>
    <g fill="none" :stroke="`url(#rhr-${uid}-rail)`" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" :filter="`url(#rhr-${uid}-metal)`">
      <path d="M 60 58 H 255" />
      <path d="M 60 142 H 255" />
      <path d="M 60 58 V 142" />
    </g>
    <!-- 导体棒（虚线为运动前的位置） -->
    <line x1="150" y1="58" x2="150" y2="142" stroke="var(--c-neutral-500)" stroke-width="2" stroke-dasharray="6 4" />
    <line x1="215" y1="58" x2="215" y2="142" stroke="var(--c-velocity)" stroke-opacity="0.28" stroke-width="11" stroke-linecap="round" />
    <line x1="215" y1="58" x2="215" y2="142" :stroke="`url(#rhr-${uid}-rod)`" stroke-width="5" stroke-linecap="round" :filter="`url(#rhr-${uid}-metal)`" />
    <circle cx="215" cy="58" r="4.2" fill="#e2e8f0" stroke="#475569" stroke-width="1.2" />
    <circle cx="215" cy="142" r="4.2" fill="#e2e8f0" stroke="#475569" stroke-width="1.2" />
    <!-- 速度 -->
    <g :filter="`url(#rhr-${uid}-blue)`">
      <CourseArrow :from="{ x: 152, y: 170 }" :to="{ x: 215, y: 170 }" stroke="var(--c-velocity)" :stroke-width="2.8" :head-size="9" />
    </g>
    <text x="183" y="162" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-velocity)">v</text>
    <!-- 感应电流：沿回路逆时针 -->
    <g fill="none" stroke="var(--c-physics)" stroke-opacity="0.18" stroke-width="9" stroke-linecap="round">
      <line x1="215" y1="132" x2="215" y2="68" />
      <line x1="203" y1="58" x2="74" y2="58" />
      <line x1="60" y1="80" x2="60" y2="122" />
      <line x1="74" y1="142" x2="203" y2="142" />
    </g>
    <g :filter="`url(#rhr-${uid}-teal)`">
      <CourseArrow :from="{ x: 215, y: 132 }" :to="{ x: 215, y: 68 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="8" />
      <CourseArrow :from="{ x: 203, y: 58 }" :to="{ x: 74, y: 58 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="8" />
      <CourseArrow :from="{ x: 60, y: 80 }" :to="{ x: 60, y: 122 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="8" />
      <CourseArrow :from="{ x: 74, y: 142 }" :to="{ x: 203, y: 142 }" stroke="var(--c-physics)" :stroke-width="2.8" :head-size="8" />
    </g>
    <text x="244" y="88" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-physics)">I</text>
  </svg>
</template>
