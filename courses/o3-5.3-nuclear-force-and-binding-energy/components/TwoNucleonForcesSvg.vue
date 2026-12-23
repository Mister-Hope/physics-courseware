<!-- 5.3 P4：两个质子各受电磁斥力（向外）与核力（向内），下方标出核力作用范围约 1e-15 m -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 440 232" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-proton`" cx="0.35" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.42" stop-color="#f87171" />
        <stop offset="1" stop-color="#991b1b" />
      </radialGradient>
      <radialGradient :id="`${uid}-proton-halo`">
        <stop offset="0.48" stop-color="#f87171" stop-opacity="0.28" />
        <stop offset="0.8" stop-color="#f87171" stop-opacity="0.08" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-nuclear`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.2" />
        <stop offset="0.65" stop-color="#e2a846" stop-opacity="0.07" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-arrow-glow`" x="-40%" y="-120%" width="180%" height="340%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <ellipse cx="220" cy="104" rx="98" ry="62" :fill="paint('nuclear')" />
    <CourseArrow :from="{ x: 118, y: 104 }" :to="{ x: 26, y: 104 }" stroke="var(--c-accent-2)" :stroke-width="3.2" />
    <CourseArrow :from="{ x: 322, y: 104 }" :to="{ x: 414, y: 104 }" stroke="var(--c-accent-2)" :stroke-width="3.2" />
    <g :filter="paint('arrow-glow')">
      <animate attributeName="opacity" values="0.62;1;0.62" dur="3.2s" repeatCount="indefinite" />
      <CourseArrow :from="{ x: 182, y: 104 }" :to="{ x: 214, y: 104 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 258, y: 104 }" :to="{ x: 226, y: 104 }" stroke="var(--c-accent)" :stroke-width="3.2" />
    </g>
    <circle cx="150" cy="104" r="48" :fill="paint('proton-halo')" />
    <circle cx="290" cy="104" r="48" :fill="paint('proton-halo')" />
    <circle cx="150" cy="104" r="30" :fill="paint('proton')" stroke="#fecaca" stroke-opacity="0.35" stroke-width="1" />
    <circle cx="290" cy="104" r="30" :fill="paint('proton')" stroke="#fecaca" stroke-opacity="0.35" stroke-width="1" />
    <text x="150" y="104" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-size="24" fill="var(--c-bg)">+</text>
    <text x="290" y="104" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-size="24" fill="var(--c-bg)">+</text>
    <text x="71" y="78" text-anchor="middle" font-size="14" fill="var(--c-accent-2)">电磁斥力</text>
    <text x="369" y="78" text-anchor="middle" font-size="14" fill="var(--c-accent-2)">电磁斥力</text>
    <text x="220" y="78" text-anchor="middle" font-size="14" fill="var(--c-accent)">核力</text>
    <line x1="150" y1="172" x2="150" y2="188" stroke="var(--c-line)" stroke-width="1.2" />
    <line x1="290" y1="172" x2="290" y2="188" stroke="var(--c-line)" stroke-width="1.2" />
    <line x1="150" y1="180" x2="290" y2="180" stroke="var(--c-line)" stroke-width="1.2" stroke-dasharray="5 5" />
    <text x="220" y="208" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">
      <tspan>约 </tspan>
      <tspan font-family="KaTeX_Math" font-style="italic" font-size="14">10</tspan>
      <tspan font-family="KaTeX_Main" font-size="10" dy="-5">−15</tspan>
      <tspan font-family="KaTeX_Main" dy="5"> m</tspan>
    </text>
  </svg>
</template>
