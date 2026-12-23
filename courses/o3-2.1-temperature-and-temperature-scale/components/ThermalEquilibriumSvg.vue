<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const equal = computed<boolean>(() => step >= 2);
const heat = computed<boolean>(() => step >= 1);

/** 两团气体中固定分布的分子：平时保持静态，只有传热箭头出现后才提示方向。 */
const molecules = [
  { x: 88, y: 114, r: 5.4 },
  { x: 132, y: 138, r: 4.1 },
  { x: 176, y: 120, r: 5.8 },
  { x: 222, y: 150, r: 4.3 },
  { x: 262, y: 116, r: 5.1 },
  { x: 302, y: 142, r: 5.6 },
  { x: 330, y: 112, r: 4.4 },
  { x: 100, y: 170, r: 4.6 },
  { x: 148, y: 182, r: 5.4 },
  { x: 198, y: 192, r: 4.4 },
  { x: 244, y: 174, r: 5.5 },
  { x: 292, y: 190, r: 4.1 },
  { x: 326, y: 166, r: 5.4 },
  { x: 70, y: 196, r: 4.2 },
  { x: 126, y: 212, r: 4.5 },
  { x: 180, y: 160, r: 4.1 },
  { x: 224, y: 206, r: 4.5 },
  { x: 270, y: 212, r: 4.6 },
  { x: 308, y: 210, r: 4.3 },
  { x: 88, y: 208, r: 3.8 },
];
</script>

<template>
  <svg viewBox="0 0 800 300" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="te-glass-hot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-danger)" stop-opacity="0.2" />
        <stop offset="55%" stop-color="var(--c-danger)" stop-opacity="0.08" />
        <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0.02" />
      </linearGradient>
      <linearGradient id="te-glass-cold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.19" />
        <stop offset="55%" stop-color="var(--c-velocity)" stop-opacity="0.08" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.02" />
      </linearGradient>
      <linearGradient id="te-glass-equal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.17" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.04" />
      </linearGradient>
      <radialGradient id="te-mol-hot" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 70%)" />
        <stop offset="35%" stop-color="var(--c-danger)" />
        <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0.58" />
      </radialGradient>
      <radialGradient id="te-mol-cold" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 70%)" />
        <stop offset="35%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.58" />
      </radialGradient>
      <radialGradient id="te-mol-equal" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 70%)" />
        <stop offset="35%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.58" />
      </radialGradient>
    </defs>

    <g v-if="equal">
      <rect x="330" y="14" width="140" height="34" rx="17" fill="rgb(226 168 70 / 15%)" stroke="var(--c-accent)" stroke-width="1.2" />
      <text x="400" y="37" text-anchor="middle" font-size="15" fill="var(--c-accent)">热平衡</text>
    </g>

    <text x="210" y="76" text-anchor="middle" font-size="15" fill="var(--c-text)">系统 A</text>
    <text x="590" y="76" text-anchor="middle" font-size="15" fill="var(--c-text)">系统 B</text>

    <g>
      <rect
        x="60"
        y="86"
        width="300"
        height="160"
        rx="18"
        :fill="equal ? 'url(#te-glass-equal)' : 'url(#te-glass-hot)'"
        :stroke="equal ? 'var(--c-accent)' : 'var(--c-danger)'"
        stroke-width="1.6"
      />
      <rect
        x="440"
        y="86"
        width="300"
        height="160"
        rx="18"
        :fill="equal ? 'url(#te-glass-equal)' : 'url(#te-glass-cold)'"
        :stroke="equal ? 'var(--c-accent)' : 'var(--c-velocity)'"
        stroke-width="1.6"
      />
      <path d="M78 96 Q210 87 342 96" fill="none" stroke="rgb(255 255 255 / 13%)" stroke-width="2" stroke-linecap="round" />
      <path d="M458 96 Q590 87 722 96" fill="none" stroke="rgb(255 255 255 / 13%)" stroke-width="2" stroke-linecap="round" />
    </g>

    <g>
      <circle
        v-for="(m, i) in molecules"
        :key="`a-${i}`"
        :cx="m.x"
        :cy="m.y"
        :r="m.r"
        :fill="equal ? 'url(#te-mol-equal)' : 'url(#te-mol-hot)'"
        :opacity="equal ? 0.92 : 0.95"
      />
      <circle
        v-for="(m, i) in molecules"
        :key="`b-${i}`"
        :cx="m.x + 380"
        :cy="m.y"
        :r="m.r"
        :fill="equal ? 'url(#te-mol-equal)' : 'url(#te-mol-cold)'"
        :opacity="equal ? 0.92 : 0.95"
      />
    </g>

    <text x="106" y="236" text-anchor="middle" font-size="14" :fill="equal ? 'var(--c-accent)' : 'var(--c-danger)'">{{ equal ? "同温" : "高温" }}</text>
    <text x="686" y="236" text-anchor="middle" font-size="14" :fill="equal ? 'var(--c-accent)' : 'var(--c-velocity)'">{{ equal ? "同温" : "低温" }}</text>

    <g v-if="!equal">
      <text x="190" y="272" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">放热</text>
      <text x="610" y="272" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">吸热</text>
    </g>

    <g v-if="heat && !equal">
      <circle cx="400" cy="166" r="26" fill="rgb(226 168 70 / 8%)" stroke="rgb(226 168 70 / 28%)" stroke-width="1" stroke-dasharray="3 5">
        <animateTransform attributeName="transform" type="rotate" from="0 400 166" to="360 400 166" dur="12s" repeatCount="indefinite" />
      </circle>
      <CourseArrow :from="{ x: 380, y: 166 }" :to="{ x: 420, y: 166 }" stroke="var(--c-accent)" :stroke-width="2.8" label="热量" :label-dy="-14" />
    </g>

    <g v-if="!equal">
      <text x="210" y="292" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-danger)">
        T<tspan baseline-shift="sub" font-size="11">A</tspan>
      </text>
      <text x="590" y="292" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-velocity)">
        T<tspan baseline-shift="sub" font-size="11">B</tspan>
      </text>
    </g>
    <g v-else>
      <text x="400" y="292" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent)">
        T<tspan baseline-shift="sub" font-size="11">A</tspan> = T<tspan baseline-shift="sub" font-size="11">B</tspan> = T
      </text>
    </g>
  </svg>
</template>
