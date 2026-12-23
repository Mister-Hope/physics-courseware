<script setup lang="ts">
import { useId } from 'vue';

const uid = `bh-${useId().replaceAll(/[^a-zA-Z0-9_-]/gu, '')}`;

const { showForces = false, showLength = false } = defineProps<{
  showForces?: boolean;
  showLength?: boolean;
}>();
</script>

<template>
  <!-- 4.5 第二课时：水平传送带，物块轻放在 A 端，带以 v0 向右匀速 -->
  <svg viewBox="0 0 420 232" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-belt`" x1="0" y1="112" x2="0" y2="138" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-700)" />
        <stop offset="0.45" stop-color="var(--c-neutral-900)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <radialGradient :id="`${uid}-roller`" cx="0.36" cy="0.3" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.5" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <linearGradient :id="`${uid}-block`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.62" />
        <stop offset="0.48" stop-color="var(--c-velocity)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.42" />
      </linearGradient>
    </defs>
    <rect x="30" y="112" width="340" height="26" rx="13" :fill="`url(#${uid}-belt)`" stroke="var(--c-accent-light)" stroke-width="2.6" />
    <line x1="46" y1="116.5" x2="354" y2="116.5" stroke="var(--c-accent-light)" stroke-opacity="0.34" stroke-width="1.3" stroke-linecap="round" />
    <g stroke="var(--c-accent-light)" stroke-opacity="0.22" stroke-width="1.4" stroke-linecap="round">
      <line x1="68" y1="119" x2="68" y2="131" />
      <line x1="92" y1="119" x2="92" y2="131" />
      <line x1="116" y1="119" x2="116" y2="131" />
      <line x1="140" y1="119" x2="140" y2="131" />
      <line x1="164" y1="119" x2="164" y2="131" />
      <line x1="188" y1="119" x2="188" y2="131" />
      <line x1="212" y1="119" x2="212" y2="131" />
      <line x1="236" y1="119" x2="236" y2="131" />
      <line x1="260" y1="119" x2="260" y2="131" />
      <line x1="284" y1="119" x2="284" y2="131" />
      <line x1="308" y1="119" x2="308" y2="131" />
      <line x1="332" y1="119" x2="332" y2="131" />
    </g>
    <circle cx="43" cy="125" r="12" :fill="`url(#${uid}-roller)`" stroke="var(--c-accent-light)" stroke-width="2.4" />
    <circle cx="43" cy="125" r="7.5" fill="none" stroke="var(--c-accent)" stroke-opacity="0.7" stroke-width="1.2" />
    <circle cx="43" cy="125" r="3.2" fill="var(--c-accent-light)" />
    <circle cx="357" cy="125" r="12" :fill="`url(#${uid}-roller)`" stroke="var(--c-accent-light)" stroke-width="2.4" />
    <circle cx="357" cy="125" r="7.5" fill="none" stroke="var(--c-accent)" stroke-opacity="0.7" stroke-width="1.2" />
    <circle cx="357" cy="125" r="3.2" fill="var(--c-accent-light)" />
    <rect
      x="112"
      y="70"
      width="60"
      height="42"
      rx="4"
      :fill="`url(#${uid}-block)`"
      stroke="var(--c-velocity-light)"
      stroke-width="2.4"
    />
    <line x1="122" y1="77" x2="162" y2="77" stroke="#fff" stroke-opacity="0.34" stroke-width="2" stroke-linecap="round" />
    <text x="92" y="97" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text)">m</text>
    <CourseArrow :from="{ x: 212, y: 125 }" :to="{ x: 288, y: 125 }" stroke="var(--c-accent)" :stroke-width="2.4" />
    <text x="250" y="111" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">
      v<tspan dy="4" font-size="14">0</tspan>
    </text>
    <text x="30" y="100" text-anchor="middle" font-family="KaTeX_Main" font-size="20" fill="var(--c-text-dim)">A</text>
    <text x="370" y="100" text-anchor="middle" font-family="KaTeX_Main" font-size="20" fill="var(--c-text-dim)">B</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 142, y: 91 }" :to="{ x: 200, y: 91 }" stroke="var(--c-physics)" :stroke-width="2.4" />
      <text x="186" y="78" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-physics)">
        F<tspan dy="4" font-size="13">f</tspan>
      </text>
    </g>
    <g v-if="showLength">
      <line x1="43" y1="178" x2="357" y2="178" stroke="var(--c-text-dim)" stroke-width="1.3" />
      <line x1="43" y1="172" x2="43" y2="184" stroke="var(--c-text-dim)" stroke-width="1.3" />
      <line x1="357" y1="172" x2="357" y2="184" stroke="var(--c-text-dim)" stroke-width="1.3" />
      <text x="200" y="206" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text-dim)">L</text>
    </g>
  </svg>
</template>
