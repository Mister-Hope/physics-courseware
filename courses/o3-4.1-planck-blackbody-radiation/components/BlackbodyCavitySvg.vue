<!-- 4.1 P4：带小孔的空腔——电磁波射入小孔后在腔内多次反射并被吸收（step 控制分步） -->
<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 460 280" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-wall`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#1e293b" />
        <stop offset="1" stop-color="#0b1220" />
      </linearGradient>
      <radialGradient :id="`${uid}-void`" cx="0.5" cy="0.48" r="0.72">
        <stop offset="0" stop-color="#0f172a" />
        <stop offset="0.72" stop-color="#050914" />
        <stop offset="1" stop-color="#020617" />
      </radialGradient>
      <radialGradient :id="`${uid}-hole`">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.85" />
        <stop offset="0.42" stop-color="#e2a846" stop-opacity="0.32" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`${uid}-wave`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#f59e0b" />
      </linearGradient>
    </defs>
    <rect x="56" y="46" width="262" height="178" rx="10" :fill="paint('wall')" stroke="var(--c-border-glow)" stroke-width="1.5" />
    <rect x="74" y="64" width="226" height="142" rx="6" :fill="paint('void')" stroke="var(--c-border)" stroke-width="1.1" />
    <circle cx="300" cy="135" r="32" :fill="paint('hole')">
      <animate attributeName="opacity" values="0.75;0.4;0.75" dur="2.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="300" cy="135" r="13" fill="var(--c-bg)" stroke="var(--c-accent)" stroke-width="1.5" />
    <g class="bb-hide" :class="{ 'bb-show': step >= 1 }">
      <CourseArrow :from="{ x: 434, y: 112 }" :to="{ x: 318, y: 130 }" stroke="var(--c-velocity)" :stroke-width="1.6" :head-size="8" />
      <CourseArrow :from="{ x: 434, y: 156 }" :to="{ x: 318, y: 140 }" stroke="var(--c-velocity)" :stroke-width="1.6" :head-size="8" />
      <path
        d="M 300 135 L 268 96 L 238 172 L 206 110 L 174 176 L 142 118 L 112 168"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="5"
        opacity="0.14"
        stroke-linecap="round"
      />
      <path
        d="M 300 135 L 268 96 L 238 172 L 206 110 L 174 176 L 142 118 L 112 168"
        fill="none"
        :stroke="paint('wave')"
        stroke-width="1.5"
        stroke-dasharray="4 4"
        opacity="0.85"
      />
      <circle cx="268" cy="96" r="2.8" fill="#fde68a" opacity="0.9" />
      <circle cx="238" cy="172" r="2.8" fill="#fde68a" opacity="0.9" />
      <circle cx="206" cy="110" r="2.8" fill="#fde68a" opacity="0.9" />
      <circle cx="174" cy="176" r="2.8" fill="#fde68a" opacity="0.9" />
      <text x="410" y="96" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">入射电磁波</text>
    </g>
    <g class="bb-hide" :class="{ 'bb-show': step >= 2 }">
      <path d="M 310 112 C 332 96 338 142 358 118" fill="none" stroke="var(--c-accent)" stroke-width="1.7" stroke-linecap="round" opacity="0.8" />
      <path d="M 312 128 C 336 116 342 156 366 132" fill="none" stroke="var(--c-physics)" stroke-width="1.5" stroke-linecap="round" opacity="0.65" />
      <path d="M 312 146 C 334 138 340 170 362 154" fill="none" stroke="var(--c-velocity)" stroke-width="1.4" stroke-linecap="round" opacity="0.5" />
      <text x="402" y="214" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">出射辐射</text>
    </g>
    <line x1="300" y1="152" x2="330" y2="182" stroke="var(--c-text-dim)" stroke-width="1" opacity="0.6" />
    <text x="336" y="194" font-size="13" fill="var(--c-text-dim)">小孔</text>
    <text x="180" y="248" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">空腔</text>
  </svg>
</template>

<style scoped>
.bb-hide {
  visibility: hidden;
}

.bb-show {
  visibility: visible;
}
</style>
