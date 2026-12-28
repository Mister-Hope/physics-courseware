<!-- 第 16 页：电流天平示意（右臂悬挂矩形线圈，磁场垂直纸面，左盘加砝码） -->
<script setup>
import { useId } from "vue";

defineProps({ step: { type: Number, default: 0 } });
const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg viewBox="0 0 480 340" width="480" height="340" class="course-fig cb" role="img" aria-label="电流天平示意">
    <defs>
      <radialGradient :id="`cb-${uid}-bg`" cx="50%" cy="42%" r="70%">
        <stop offset="0%" stop-color="var(--c-surface-solid)" stop-opacity="0.75" />
        <stop offset="62%" stop-color="var(--c-bg-soft)" stop-opacity="0.55" />
        <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0.9" />
      </radialGradient>
      <linearGradient :id="`cb-${uid}-metal`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-neutral-600)" />
        <stop offset="38%" stop-color="var(--c-neutral-200)" />
        <stop offset="68%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient :id="`cb-${uid}-beam`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="50%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient :id="`cb-${uid}-gold`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-accent-glow)" />
        <stop offset="42%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent-glow)" />
      </linearGradient>
      <linearGradient :id="`cb-${uid}-pan`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="45%" stop-color="var(--c-surface-solid)" />
        <stop offset="100%" stop-color="var(--c-neutral-900)" />
      </linearGradient>
      <linearGradient :id="`cb-${uid}-copper`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="55%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-accent-glow)" />
      </linearGradient>
      <radialGradient :id="`cb-${uid}-field`" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.02" />
      </radialGradient>
      <filter :id="`cb-${uid}-shadow`" filterUnits="userSpaceOnUse" x="0" y="0" width="480" height="340">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="var(--c-bg)" flood-opacity="0.6" />
      </filter>
      <filter :id="`cb-${uid}-force-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="480" height="340">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="var(--c-force)" flood-opacity="0.55" />
      </filter>
    </defs>
    <rect x="24" y="14" width="432" height="312" rx="20" :fill="`url(#cb-${uid}-bg)`" stroke="var(--c-border)" stroke-width="1.2" />
    <g opacity="0.5">
      <circle cx="410" cy="56" r="3" fill="var(--c-accent-2)" />
      <circle cx="424" cy="72" r="2" fill="var(--c-accent-2)" />
      <circle cx="396" cy="78" r="2" fill="var(--c-accent)" />
    </g>
    <g :filter="`url(#cb-${uid}-shadow)`">
      <rect x="208" y="24" width="64" height="12" rx="6" :fill="`url(#cb-${uid}-metal)`" />
      <rect x="232" y="34" width="16" height="40" rx="4" :fill="`url(#cb-${uid}-metal)`" />
      <rect x="106" y="64" width="268" height="10" rx="5" :fill="`url(#cb-${uid}-beam)`" />
      <line x1="116" y1="67" x2="364" y2="67" stroke="var(--c-neutral-50)" stroke-opacity="0.5" stroke-width="1.3" stroke-linecap="round" />
      <path d="M240 70 L228 92 L252 92 Z" :fill="`url(#cb-${uid}-metal)`" stroke="var(--c-neutral-500)" stroke-width="1.2" stroke-linejoin="round" />
      <circle cx="240" cy="72" r="5" fill="var(--c-neutral-50)" stroke="var(--c-neutral-600)" stroke-width="1.6" />
    </g>
    <g stroke="var(--c-text-dim)" stroke-width="1.6" stroke-linecap="round" fill="none">
      <line x1="130" y1="72" x2="130" y2="118" />
      <path d="M130 108 L116 124 M130 108 L144 124" stroke-opacity="0.75" />
      <line x1="350" y1="72" x2="350" y2="112" />
      <path d="M350 104 L338 114 M350 104 L362 114" stroke-opacity="0.75" />
    </g>
    <ellipse cx="130" cy="123" rx="36" ry="6.5" fill="var(--c-neutral-500)" stroke="var(--c-neutral-200)" stroke-width="1.2" />
    <path
      d="M94 124 H166 L154 150 H106 Z"
      :fill="`url(#cb-${uid}-pan)`"
      stroke="var(--c-neutral-200)"
      stroke-opacity="0.75"
      stroke-width="1.6"
      stroke-linejoin="round"
    />
    <path d="M104 130 H156" stroke="var(--c-neutral-200)" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round" />
    <g :filter="`url(#cb-${uid}-shadow)`">
      <rect x="117" y="99" width="26" height="24" rx="4" :fill="`url(#cb-${uid}-gold)`" />
      <ellipse cx="130" cy="100" rx="9" ry="3.4" fill="var(--c-accent-light)" />
      <rect x="126" y="93" width="8" height="6" rx="2.5" fill="var(--c-accent-light)" />
      <line x1="122" y1="104" x2="122" y2="118" stroke="var(--c-neutral-50)" stroke-opacity="0.45" stroke-width="1.6" stroke-linecap="round" />
    </g>
    <text x="130" y="176" text-anchor="middle" fill="var(--c-text-dim)" font-size="16" font-family="KaTeX_Math" font-style="italic">m</text>
    <rect
      x="284"
      y="178"
      width="132"
      height="70"
      rx="10"
      :fill="`url(#cb-${uid}-field)`"
      stroke="var(--c-field)"
      stroke-opacity="0.55"
      stroke-width="1.2"
      stroke-dasharray="6 5"
    />
    <FieldDots :x="296" :y="192" dir="in" :cols="5" :rows="2" :spacing="20" :size="3.2" :line-width="1.3" :opacity="0.9" />
    <text x="272" y="190" text-anchor="end" fill="var(--c-field)" font-size="16" font-family="KaTeX_Math" font-style="italic">B</text>
    <g :filter="`url(#cb-${uid}-shadow)`">
      <rect x="310" y="112" width="80" height="112" rx="8" fill="var(--c-accent)" fill-opacity="0.05" stroke="var(--c-copper)" stroke-width="3.4" />
      <rect x="316" y="118" width="68" height="100" rx="5" fill="none" stroke="var(--c-accent)" stroke-opacity="0.45" stroke-width="1.4" />
      <rect x="310" y="220" width="80" height="8" rx="4" :fill="`url(#cb-${uid}-copper)`" />
      <line
        class="cb-current"
        x1="316"
        y1="224"
        x2="384"
        y2="224"
        stroke="var(--c-accent-2)"
        stroke-width="3.2"
        stroke-linecap="round"
        stroke-dasharray="3 12"
      />
    </g>
    <CourseArrow :from="{ x: 322, y: 204 }" :to="{ x: 378, y: 204 }" stroke="var(--c-accent-2)" :stroke-width="2.8" label="I" :label-dx="0" :label-dy="-10" />
    <g v-show="step >= 1">
      <g :filter="`url(#cb-${uid}-force-glow)`">
        <CourseArrow :from="{ x: 350, y: 224 }" :to="{ x: 350, y: 148 }" stroke="var(--c-force)" :stroke-width="3.6" label="F" :label-dx="12" :label-dy="-2" />
      </g>
      <text x="404" y="248" fill="var(--c-text-dim)" font-size="14">
        <tspan font-family="KaTeX_Math" font-style="italic">n</tspan><tspan dx="3" font-family="sans-serif">匝</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.cb-current {
  animation: cb-flow 1.1s linear infinite;
}

@keyframes cb-flow {
  from {
    stroke-dashoffset: 30;
  }

  to {
    stroke-dashoffset: 0;
  }
}
</style>
