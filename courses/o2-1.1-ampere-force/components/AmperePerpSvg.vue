<!-- 第 8–9 页：导线与磁场垂直时的安培力（B 垂直纸面向里） -->
<script setup lang="ts">
import { computed, useId } from "vue";

const { forceScale = 0.6 } = defineProps<{ forceScale?: number }>();
const forceLength = computed(() => 40 + 110 * Math.min(1, Math.max(0, forceScale)));
const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg viewBox="0 0 480 300" class="course-fig ap" role="img" aria-label="导线与磁场垂直时的安培力">
    <defs>
      <radialGradient :id="`ap-${uid}-bg`" cx="50%" cy="46%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.12" />
        <stop offset="58%" stop-color="var(--c-accent)" stop-opacity="0.03" />
        <stop offset="100%" stop-color="var(--c-bg-soft)" stop-opacity="0.85" />
      </radialGradient>
      <linearGradient :id="`ap-${uid}-wire`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="45%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-accent-glow)" />
      </linearGradient>
      <linearGradient :id="`ap-${uid}-fade`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.3" />
        <stop offset="50%" stop-color="var(--c-accent)" stop-opacity="0.9" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.3" />
      </linearGradient>
      <filter :id="`ap-${uid}-soft`" filterUnits="userSpaceOnUse" x="0" y="0" width="480" height="300">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter :id="`ap-${uid}-force-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="480" height="300">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="var(--c-force)" flood-opacity="0.55" />
      </filter>
      <pattern :id="`ap-${uid}-grid`" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--c-border)" stroke-width="0.8" />
      </pattern>
    </defs>
    <rect x="58" y="34" width="364" height="230" rx="18" :fill="`url(#ap-${uid}-bg)`" stroke="var(--c-accent)" stroke-opacity="0.4" stroke-width="1.4" />
    <rect x="64" y="40" width="352" height="218" rx="14" :fill="`url(#ap-${uid}-grid)`" opacity="0.5" />
    <rect
      x="58"
      y="34"
      width="364"
      height="230"
      rx="18"
      fill="none"
      stroke="var(--c-accent)"
      stroke-opacity="0.16"
      stroke-width="4"
      :filter="`url(#ap-${uid}-soft)`"
    />
    <FieldDots :x="84" :y="56" dir="in" :cols="7" :rows="5" :spacing="48" :size="4.2" :line-width="1.5" :opacity="0.72" />
    <g>
      <rect x="378" y="16" width="42" height="26" rx="13" fill="var(--c-surface-solid)" stroke="var(--c-accent)" stroke-opacity="0.55" stroke-width="1.2" />
      <text x="399" y="34" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-accent)">B</text>
    </g>
    <ellipse cx="240" cy="170" rx="130" ry="10" fill="var(--c-accent)" opacity="0.14" :filter="`url(#ap-${uid}-soft)`" />
    <line x1="102" y1="170" x2="378" y2="170" stroke="var(--c-bg)" stroke-width="14" stroke-linecap="round" opacity="0.75" />
    <line x1="102" y1="170" x2="378" y2="170" :stroke="`url(#ap-${uid}-wire)`" stroke-width="9" stroke-linecap="round" />
    <line x1="110" y1="166.5" x2="370" y2="166.5" stroke="var(--c-accent-light)" stroke-opacity="0.65" stroke-width="1.8" stroke-linecap="round" />
    <circle cx="102" cy="170" r="7" :fill="`url(#ap-${uid}-wire)`" />
    <circle cx="378" cy="170" r="7" :fill="`url(#ap-${uid}-wire)`" />
    <circle cx="240" cy="170" r="5" fill="var(--c-neutral-50)" />
    <circle cx="240" cy="170" r="10" fill="none" stroke="var(--c-neutral-50)" stroke-opacity="0.35" stroke-width="1.4" />
    <line
      class="ap-stream"
      x1="122"
      y1="170"
      x2="206"
      y2="170"
      stroke="var(--c-bg)"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-dasharray="2 16"
      opacity="0.75"
    />
    <CourseArrow :from="{ x: 120, y: 170 }" :to="{ x: 200, y: 170 }" stroke="var(--c-accent-2)" :stroke-width="3.4" label="I" :label-dx="0" :label-dy="-14" />
    <g :filter="`url(#ap-${uid}-force-glow)`">
      <ellipse cx="240" :cy="170 - forceLength / 2" :rx="20" :ry="forceLength / 2 + 10" fill="var(--c-force)" opacity="0.10" />
      <CourseArrow
        :from="{ x: 240, y: 170 }"
        :to="{ x: 240, y: 170 - forceLength }"
        stroke="var(--c-force)"
        :stroke-width="3.6"
        label="F"
        :label-dx="10"
        :label-dy="0"
      />
    </g>
    <g stroke="var(--c-text-dim)" fill="none" stroke-width="1.3" stroke-linecap="round">
      <line x1="102" y1="206" x2="102" y2="222" stroke-opacity="0.7" />
      <line x1="378" y1="206" x2="378" y2="222" stroke-opacity="0.7" />
      <line x1="102" y1="214" x2="378" y2="214" stroke="var(--c-text-dim)" stroke-opacity="0.72" stroke-width="1.6" />
      <path d="M109 210 L102 214 L109 218" stroke-opacity="0.8" />
      <path d="M371 210 L378 214 L371 218" stroke-opacity="0.8" />
    </g>
    <text x="240" y="238" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text-dim)">l</text>
  </svg>
</template>

<style scoped>
.ap-stream {
  animation: ap-flow 1.2s linear infinite;
}

@keyframes ap-flow {
  from {
    stroke-dashoffset: 36;
  }

  to {
    stroke-dashoffset: 0;
  }
}
</style>
