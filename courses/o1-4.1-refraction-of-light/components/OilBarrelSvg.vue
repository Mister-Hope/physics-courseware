<!-- 4.1 第 9 页：油桶例题；桶径=高=d，油深 d/2，C 到 B 距离 d/4，O、C 由真实几何 computed 定位 -->
<template>
  <svg viewBox="55 8 340 350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ob-oil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5c66d" stop-opacity="0.46" />
        <stop offset="0.18" stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="1" stop-color="#a16207" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient id="ob-steel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#cbd5e1" stop-opacity="0.13" />
        <stop offset="0.22" stop-color="#64748b" stop-opacity="0.08" />
        <stop offset="0.8" stop-color="#94a3b8" stop-opacity="0.12" />
        <stop offset="1" stop-color="#e2e8f0" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id="ob-point" cx="34%" cy="28%" r="78%">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.48" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#64748b" />
      </radialGradient>
    </defs>
    <rect :x="A.x + 5" :y="A.y + 9" :width="d" :height="d" rx="10" fill="#020617" opacity="0.25" />
    <rect :x="A.x" :y="A.y" :width="d" :height="d" rx="8" :fill="'url(#ob-steel)'" stroke="#cbd5e1" stroke-width="2.6" opacity="1" />
    <rect :x="A.x + 5" :y="A.y + 5" :width="d - 10" :height="d - 10" rx="5" fill="none" stroke="#e2e8f0" stroke-width="1" opacity="0.16" />
    <rect :x="A.x + 3" :y="O.y" :width="d - 6" :height="B.y - O.y - 3" rx="3" fill="url(#ob-oil)" />
    <rect :x="A.x + 7" :y="O.y + 4" :width="6" :height="B.y - O.y - 12" rx="3" fill="#fde68a" opacity="0.12" />
    <line :x1="A.x + 4" :y1="O.y" :x2="B.x - 4" :y2="O.y" stroke="#e2a846" stroke-width="7" opacity="0.12" />
    <line :x1="A.x + 4" :y1="O.y" :x2="B.x - 4" :y2="O.y" stroke="#f6c667" stroke-width="2.1" opacity="0.95" />
    <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="var(--c-text-mute)" stroke-width="1.9" stroke-dasharray="7 6" />
    <g v-if="step >= 1">
      <line :x1="O.x" y1="20" :x2="O.x" y2="342" stroke="var(--c-text-mute)" stroke-width="1.7" stroke-dasharray="7 6" />
      <CourseArrow :from="A" :to="O" stroke="var(--c-accent)" :stroke-width="3" />
      <CourseArrow :from="O" :to="C" stroke="var(--c-accent-2)" :stroke-width="3" />
      <path :d="arc1" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
      <path :d="arc2" fill="none" stroke="var(--c-accent-2)" stroke-width="2.2" />
      <text :x="theta1Label.x" :y="theta1Label.y" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="24" text-anchor="middle">
        θ<tspan font-size="15" dy="4">1</tspan>
      </text>
      <text :x="theta2Label.x" :y="theta2Label.y" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic" font-size="24" text-anchor="middle">
        θ<tspan font-size="15" dy="4">2</tspan>
      </text>
      <text :x="O.x + 10" y="26" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="21">N</text>
      <text :x="O.x - 10" y="349" text-anchor="end" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="21">N'</text>
      <circle :cx="O.x" :cy="O.y" r="4.4" fill="var(--c-text)" />
      <text :x="O.x + 10" :y="O.y - 8" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="21">O</text>
      <text :x="O.x + 20" :y="O.y + 26" fill="var(--c-text-dim)" font-size="18">油</text>
    </g>
    <g v-if="step >= 2">
      <line :x1="Np.x" :y1="B.y" :x2="C.x" :y2="B.y" stroke="var(--c-physics)" stroke-width="4.5" stroke-linecap="round" />
      <text :x="(Np.x + C.x) / 2" y="333" fill="#93c5fd" font-size="19" text-anchor="middle">CN'</text>
    </g>
    <circle :cx="A.x" :cy="A.y" r="11" fill="#e2a846" opacity="0.12" />
    <circle :cx="B.x" :cy="B.y" r="11" fill="#60a5fa" opacity="0.14" />
    <circle :cx="C.x" :cy="C.y" r="11" fill="#60a5fa" opacity="0.14" />
    <circle :cx="A.x" :cy="A.y" r="4.8" fill="#e2a846" stroke="#fff2c2" stroke-width="1" />
    <circle :cx="B.x" :cy="B.y" r="4.8" fill="#60a5fa" stroke="#e0f2fe" stroke-width="1" />
    <circle :cx="C.x" :cy="C.y" r="4.8" fill="#60a5fa" stroke="#e0f2fe" stroke-width="1" />
    <text :x="A.x - 10" :y="A.y + 4" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="22" text-anchor="end">A</text>
    <text :x="B.x + 12" :y="B.y + 8" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="22">B</text>
    <text :x="C.x + 12" :y="C.y + 2" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="22">C</text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { step = 0, d = 260 } = defineProps<{ step?: number; d?: number }>();

const A = computed(() => ({ x: 90, y: 45 }));
const B = computed(() => ({ x: A.value.x + d, y: A.value.y + d }));
const O = computed(() => ({ x: A.value.x + d / 2, y: A.value.y + d / 2 }));
const Np = computed(() => ({ x: O.value.x, y: B.value.y }));
const C = computed(() => ({ x: B.value.x - d / 4, y: B.value.y }));
const theta1Deg = computed(() => (Math.atan2(O.value.x - A.value.x, O.value.y - A.value.y) * 180) / Math.PI);
const theta2Deg = computed(() => (Math.atan2(C.value.x - O.value.x, C.value.y - O.value.y) * 180) / Math.PI);
const arc1 = computed(() => {
  const r = 44;
  const rad = (theta1Deg.value * Math.PI) / 180;
  return `M ${O.value.x} ${O.value.y - r} A ${r} ${r} 0 0 0 ${O.value.x - Math.sin(rad) * r} ${O.value.y - Math.cos(rad) * r}`;
});
const arc2 = computed(() => {
  const r = 44;
  const rad = (theta2Deg.value * Math.PI) / 180;
  return `M ${O.value.x} ${O.value.y + r} A ${r} ${r} 0 0 0 ${O.value.x + Math.sin(rad) * r} ${O.value.y + Math.cos(rad) * r}`;
});
const theta1Label = computed(() => {
  const half = ((theta1Deg.value / 2) * Math.PI) / 180;
  const r = 62;
  return { x: O.value.x - Math.sin(half) * r, y: O.value.y - Math.cos(half) * r + 6 };
});
const theta2Label = computed(() => {
  const half = ((theta2Deg.value / 2) * Math.PI) / 180;
  const r = 62;
  return { x: O.value.x + Math.sin(half) * r, y: O.value.y + Math.cos(half) * r + 6 };
});
</script>
