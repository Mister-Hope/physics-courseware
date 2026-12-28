<!--
  第 4 页：I 与 B 所决定的平面 + F 垂直于该平面。
  —— 用斜二测的平面（平行四边形）表示 I、B 所在平面，I 与 B 不必互相垂直；
     F 从 I、B 的交点竖直向上，垂直于整个平面。showF 由页面点击控制。
-->
<script setup lang="ts">
import { useId } from "vue";

const { showF = false } = defineProps<{
  /** 是否显示安培力 F（点击后） */
  showF?: boolean;
}>();
const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg viewBox="0 0 480 330" width="480" height="330" class="course-fig triad" role="img" aria-label="安培力垂直于电流与磁场所决定的平面">
    <defs>
      <linearGradient :id="`tri-${uid}-plane`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.20" />
        <stop offset="48%" stop-color="var(--c-accent-2)" stop-opacity="0.07" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0.12" />
      </linearGradient>
      <radialGradient :id="`tri-${uid}-halo`" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-neutral-50)" stop-opacity="0.55" />
        <stop offset="55%" stop-color="var(--c-accent-2)" stop-opacity="0.22" />
        <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </radialGradient>
      <filter :id="`tri-${uid}-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="480" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="2.6" flood-color="var(--c-bg)" flood-opacity="0.55" />
      </filter>
      <filter :id="`tri-${uid}-force-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="480" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="var(--c-danger)" flood-opacity="0.5" />
      </filter>
      <clipPath :id="`tri-${uid}-clip`">
        <polygon points="80,238 352,238 430,150 158,150" />
      </clipPath>
    </defs>
    <ellipse cx="255" cy="204" rx="190" ry="74" :fill="`url(#tri-${uid}-halo)`" opacity="0.22" />
    <polygon points="80,238 352,238 430,150 158,150" :fill="`url(#tri-${uid}-plane)`" />
    <g :clip-path="`url(#tri-${uid}-clip)`" opacity="0.4">
      <line x1="72" y1="222" x2="372" y2="222" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="100" y1="206" x2="400" y2="206" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="128" y1="190" x2="428" y2="190" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="156" y1="174" x2="456" y2="174" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="116" y1="150" x2="182" y2="238" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="190" y1="150" x2="256" y2="238" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="264" y1="150" x2="330" y2="238" stroke="var(--c-accent-2)" stroke-width="0.9" />
      <line x1="338" y1="150" x2="404" y2="238" stroke="var(--c-accent-2)" stroke-width="0.9" />
    </g>
    <polygon
      points="80,238 352,238 430,150 158,150"
      fill="none"
      stroke="var(--c-accent-2)"
      stroke-opacity="0.62"
      stroke-width="1.8"
      stroke-dasharray="8 6"
      stroke-linejoin="round"
    />
    <line x1="80" y1="238" x2="352" y2="238" stroke="var(--c-accent-2)" stroke-opacity="0.85" stroke-width="2.2" />
    <g :filter="`url(#tri-${uid}-glow)`">
      <CourseArrow :from="{ x: 150, y: 210 }" :to="{ x: 356, y: 210 }" stroke="var(--c-accent-2)" :stroke-width="3.8" label="I" :label-dx="0" :label-dy="18" />
      <CourseArrow :from="{ x: 150, y: 210 }" :to="{ x: 268, y: 170 }" stroke="var(--c-accent)" :stroke-width="3.8" label="B" :label-dx="10" :label-dy="-10" />
    </g>
    <circle cx="150" cy="210" r="12" :fill="`url(#tri-${uid}-halo)`" />
    <circle cx="150" cy="210" r="5.4" fill="var(--c-neutral-50)" />
    <circle cx="150" cy="210" r="9.5" fill="none" stroke="var(--c-neutral-50)" stroke-opacity="0.38" stroke-width="1.4" />
    <g v-show="showF" :filter="`url(#tri-${uid}-force-glow)`">
      <line x1="150" y1="210" x2="150" y2="74" stroke="var(--c-danger)" stroke-opacity="0.18" stroke-width="12" stroke-linecap="round" />
      <CourseArrow :from="{ x: 150, y: 210 }" :to="{ x: 150, y: 74 }" stroke="var(--c-danger)" :stroke-width="4.2" label="F" :label-dx="-20" :label-dy="0" />
      <path
        d="M150 196 L164 196 L164 210"
        fill="none"
        stroke="var(--c-danger)"
        stroke-opacity="0.75"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>
