<!-- 4.5 P6：电子波（λ 与原子间距同数量级）射向周期排列的晶体；原子间距 d 用标注线标出 -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 440 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker :id="`${uid}-wave-head`" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-velocity)" />
      </marker>
      <radialGradient :id="`${uid}-atom`" cx="0.36" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.52" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.26" />
        <stop offset="0.75" stop-color="#60a5fa" stop-opacity="0.1" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-wave-glow`" x="-40%" y="-100%" width="180%" height="300%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g stroke="var(--c-border)" stroke-width="2" opacity="0.6">
      <line x1="150" y1="110" x2="360" y2="110" />
      <line x1="150" y1="180" x2="360" y2="180" />
      <line x1="150" y1="250" x2="360" y2="250" />
      <line x1="150" y1="110" x2="150" y2="250" />
      <line x1="220" y1="110" x2="220" y2="250" />
      <line x1="290" y1="110" x2="290" y2="250" />
      <line x1="360" y1="110" x2="360" y2="250" />
    </g>
    <g v-for="col in [150, 220, 290, 360]" :key="`glow-${col}`" :fill="paint('halo')">
      <circle :cx="col" cy="110" r="17" />
      <circle :cx="col" cy="180" r="17" />
      <circle :cx="col" cy="250" r="17" />
    </g>
    <g :fill="paint('atom')" stroke="var(--c-physics)" stroke-width="2.4">
      <circle
        v-for="p in [
          [150, 110],
          [220, 110],
          [290, 110],
          [360, 110],
          [150, 180],
          [220, 180],
          [290, 180],
          [360, 180],
          [150, 250],
          [220, 250],
          [290, 250],
          [360, 250],
        ]"
        :key="p.join('-')"
        :cx="p[0]"
        :cy="p[1]"
        r="12"
      />
    </g>
    <g stroke="var(--c-accent)" stroke-width="2" fill="none">
      <line x1="150" y1="58" x2="220" y2="58" />
      <line x1="150" y1="52" x2="150" y2="64" />
      <line x1="220" y1="52" x2="220" y2="64" />
    </g>
    <text x="185" y="48" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="20" fill="var(--c-accent)">d</text>
    <g :filter="paint('wave-glow')">
      <path d="M 14 180 q 8 -14 16 0 t 16 0 t 16 0 t 16 0 t 16 0" fill="none" stroke="var(--c-velocity)" stroke-width="2.8" stroke-linecap="round" />
      <line x1="94" y1="180" x2="124" y2="180" stroke="var(--c-velocity)" stroke-width="2.8" :marker-end="paint('wave-head')" />
    </g>
    <text x="68" y="146" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-velocity)">电子波</text>
    <text x="255" y="290" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">晶体</text>
  </svg>
</template>
