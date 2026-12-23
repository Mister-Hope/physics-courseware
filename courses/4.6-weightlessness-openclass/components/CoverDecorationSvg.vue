<script setup lang="ts">
import { useId } from "vue";

/** 渐变 / 光晕按实例唯一，避免 Slidev 相邻页同名 id 互相覆盖 */
const uid = useId();

const CURVE = "M 26 108 H 76 C 94 108 102 146 120 146 C 138 146 148 62 166 62 C 184 62 192 108 212 108 H 258";
const AREA = `${CURVE} V 148 H 26 Z`;
</script>

<template>
  <!-- 第 1 页封面右下角装饰：力传感器测下蹲时的示数曲线——先变小、后变大、再回到重力大小 -->
  <svg viewBox="0 0 280 170" width="320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="uid + '-cgStroke'" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-velocity)" />
        <stop offset="46%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-velocity)" />
      </linearGradient>
      <linearGradient :id="uid + '-cgArea'" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.2" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </linearGradient>
      <filter :id="uid + '-cgGlow'" x="-20%" y="-80%" width="140%" height="260%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path :d="AREA" :fill="'url(#' + uid + '-cgArea)'" />
    <line
      x1="22"
      y1="108"
      x2="262"
      y2="108"
      stroke="color-mix(in srgb, var(--c-force) 55%, transparent)"
      stroke-width="1.2"
      stroke-dasharray="6 6"
    />
    <text x="26" y="100" font-family="KaTeX_Math" font-style="italic" font-size="14" fill="color-mix(in srgb, var(--c-force) 85%, transparent)">mg</text>
    <path
      :d="CURVE"
      fill="none"
      :stroke="'url(#' + uid + '-cgStroke)'"
      :filter="'url(#' + uid + '-cgGlow)'"
      stroke-width="3"
      stroke-linecap="round"
    />
    <circle cx="166" cy="62" r="3.4" fill="var(--c-accent)" class="cg-peak" />
  </svg>
</template>

<style scoped>
.cg-peak {
  animation: cgPulse 3.6s ease-in-out infinite;
  filter: drop-shadow(0 0 4px var(--c-accent));
}

@keyframes cgPulse {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-peak {
    animation: none;
  }
}
</style>
