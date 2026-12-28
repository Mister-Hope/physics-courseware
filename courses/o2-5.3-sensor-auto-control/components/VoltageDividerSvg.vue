<script setup lang="ts">
import { useId } from "vue";
// 第 9 页：R1 与 RG 串联分压，把 RG 的阻值变化变成基极电压 U_b
const uid = useId();
</script>

<template>
  <svg viewBox="0 0 520 350" class="vd-svg" role="img" aria-label="R1 与光敏电阻 RG 串联分压电路">
    <defs>
      <linearGradient :id="`vd-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#182746" />
        <stop offset="0.55" stop-color="#101a32" />
        <stop offset="1" stop-color="#080d1b" />
      </linearGradient>
      <radialGradient :id="`vd-${uid}-warm`" cx="0.78" cy="0.15" r="0.8">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.14" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`vd-${uid}-cool`" cx="0.15" cy="0.85" r="0.75">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.18" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`vd-${uid}-wire`" gradientUnits="userSpaceOnUse" x1="50" y1="70" x2="330" y2="330">
        <stop offset="0" stop-color="#f0f5ff" />
        <stop offset="0.48" stop-color="#b8c6dd" />
        <stop offset="1" stop-color="#7d93b5" />
      </linearGradient>
      <radialGradient id="vd-hub">
        <stop offset="0" stop-color="#ffd58a" stop-opacity="0.55" />
        <stop offset="0.45" stop-color="#e2a846" stop-opacity="0.18" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`vd-${uid}-rg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#604a2a" stop-opacity="0.34" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.05" />
      </linearGradient>
      <filter :id="`vd-${uid}-gold`" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`vd-${uid}-blue`" x="-40%" y="-80%" width="180%" height="260%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`vd-${uid}-shadow`" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#030712" flood-opacity="0.5" />
      </filter>
    </defs>
    <rect x="1" y="1" width="518" height="348" rx="20" fill="url(#vd-bg)" stroke="#2a3a5a" stroke-width="1.4" />
    <rect x="1" y="1" width="518" height="348" rx="20" fill="url(#vd-warm)" />
    <rect x="1" y="1" width="518" height="348" rx="20" fill="url(#vd-cool)" />
    <rect x="288" y="214" width="84" height="84" rx="14" :fill="`url(#vd-${uid}-rg)`" />
    <g :filter="`url(#vd-${uid}-shadow)`">
      <!-- 导轨 -->
      <path
        d="M 50 70 L 330 70 M 50 330 L 330 330 M 50 70 L 50 182 M 50 218 L 50 330"
        fill="none"
        :stroke="`url(#vd-${uid}-wire)`"
        stroke-width="1.8"
        stroke-linecap="round"
      />
      <CircuitBattery :x="50" :y="200" orientation="vertical" polarity emf="E" />

      <!-- R1（可调） -->
      <path d="M 330 70 L 330 96" fill="none" :stroke="`url(#vd-${uid}-wire)`" stroke-width="1.8" />
      <CircuitRheostat :x="330" :y="120" orientation="vertical" :slider="0.5" />
      <path d="M 330 144 L 330 190" fill="none" :stroke="`url(#vd-${uid}-wire)`" stroke-width="1.8" />

      <!-- 分压点 b -->
      <circle cx="330" cy="190" r="13" fill="url(#vd-hub)" />
      <circle cx="330" cy="190" r="3.8" fill="#ffe2a0" :filter="`url(#vd-${uid}-gold)`" />

      <!-- RG -->
      <CircuitResistor :x="330" :y="240" orientation="vertical" />
      <path d="M 330 264 L 330 330" fill="none" :stroke="`url(#vd-${uid}-wire)`" stroke-width="1.8" />

      <!-- b 点接三极管基极 -->
      <CourseArrow :from="{ x: 330, y: 190 }" :to="{ x: 452, y: 190 }" stroke="#60a5fa" :head-size="9" :filter="`url(#vd-${uid}-blue)`" />

      <!-- U_b：RG 两端电压 -->
      <path
        d="M 300 190 L 318 190 M 300 330 L 318 330 M 300 190 L 300 330"
        fill="none"
        stroke="#e2a846"
        stroke-width="1.2"
        stroke-dasharray="5 5"
        :filter="`url(#vd-${uid}-gold)`"
      />

      <!-- 标注 -->
      <text x="308" y="262" text-anchor="end" font-size="17" fill="#f3b24b">
        <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
        <tspan font-family="KaTeX_Main" font-size="12" baseline-shift="sub">b</tspan>
      </text>
      <text x="362" y="126" font-size="16" fill="var(--c-text)">
        <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
        <tspan font-family="KaTeX_Main" font-size="11" baseline-shift="sub">1</tspan>
      </text>
      <text x="348" y="246" font-size="16" fill="#f3b24b">
        <tspan font-family="KaTeX_Math" font-style="italic">R</tspan>
        <tspan font-family="KaTeX_Main" font-size="11" baseline-shift="sub">G</tspan>
      </text>
      <text x="462" y="196" font-size="15" fill="var(--c-text-dim)">基极</text>
    </g>
  </svg>
</template>

<style scoped>
.vd-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
