<script setup lang="ts">
// 第 9 页：防止共振——悬索桥的风致振动，以及 TMD 用弹簧、阻尼器、质量块减振。
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId();
</script>

<template>
  <svg viewBox="0 0 900 230" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`rp26-${uid}-deck`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.5" stop-color="#dbe4f0" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <linearGradient :id="`rp26-${uid}-tower`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient :id="`rp26-${uid}-building`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2c3e55" />
        <stop offset="1" stop-color="#172434" />
      </linearGradient>
      <linearGradient :id="`rp26-${uid}-mass`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7ff3e4" />
        <stop offset="0.5" stop-color="#2dd4bf" />
        <stop offset="1" stop-color="#0e7490" />
      </linearGradient>
    </defs>
    <rect x="18" y="10" width="410" height="210" rx="22" fill="var(--c-surface)" stroke="var(--c-line)" stroke-width="1.4" />
    <rect x="472" y="10" width="410" height="210" rx="22" fill="var(--c-surface)" stroke="var(--c-line)" stroke-width="1.4" />
    <line x1="52" y1="202" x2="394" y2="202" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.45" />
    <rect x="101.5" y="48" width="5" height="138" rx="2.5" :fill="`url(#rp26-${uid}-tower)`" />
    <rect x="327.5" y="48" width="5" height="138" rx="2.5" :fill="`url(#rp26-${uid}-tower)`" />
    <rect x="84" y="46.5" width="40" height="3" rx="1.5" :fill="`url(#rp26-${uid}-tower)`" />
    <rect x="310" y="46.5" width="40" height="3" rx="1.5" :fill="`url(#rp26-${uid}-tower)`" />
    <path d="M 38 165 Q 70 44 104 48 Q 217 218 330 48 Q 364 44 396 165" fill="none" :stroke="`url(#rp26-${uid}-tower)`" stroke-width="2.2" />
    <rect x="38" y="153" width="358" height="8" rx="4" :fill="`url(#rp26-${uid}-deck)`" />
    <line x1="50" y1="154.5" x2="384" y2="154.5" stroke="#fff" stroke-width="1" opacity="0.25" />
    <line x1="168" y1="128" x2="168" y2="157" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.55" />
    <line x1="217" y1="139" x2="217" y2="157" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.55" />
    <line x1="266" y1="128" x2="266" y2="157" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.55" />
    <CourseArrow :from="{ x: 34, y: 106 }" :to="{ x: 92, y: 106 }" stroke="var(--c-accent-2)" :stroke-width="2.4" :head-size="8" />
    <text x="44" y="99" font-family="KaTeX_Main" font-size="19" fill="var(--c-accent-2)">风</text>
    <text x="220" y="199" text-anchor="middle" font-size="19" fill="var(--c-text-dim)">悬索桥</text>
    <g v-if="step >= 1">
      <path d="M 46 157 Q 120 199 217 170 Q 313 143 390 157" fill="none" stroke="var(--c-accent)" stroke-width="2.2" stroke-dasharray="6 6" />
      <text x="220" y="42" text-anchor="middle" font-size="20" fill="var(--c-accent)">桥面扭振</text>
    </g>
    <line x1="520" y1="196" x2="848" y2="196" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.45" />
    <rect x="600" y="92" width="164" height="98" rx="8" :fill="`url(#rp26-${uid}-building)`" stroke="var(--c-text-dim)" stroke-width="2" />
    <line x1="612" y1="124" x2="752" y2="124" stroke="var(--c-text-dim)" stroke-width="1" opacity="0.35" />
    <line x1="612" y1="152" x2="752" y2="152" stroke="var(--c-text-dim)" stroke-width="1" opacity="0.35" />
    <text x="682" y="148" text-anchor="middle" font-size="20" fill="var(--c-text-dim)">建筑</text>
    <rect x="644" y="30" width="76" height="30" rx="7" :fill="`url(#rp26-${uid}-mass)`" />
    <line x1="652" y1="35" x2="712" y2="35" stroke="#fff" stroke-width="1.5" opacity="0.3" stroke-linecap="round" />
    <path
      d="M 682 60 L 669 67 L 695 75 L 669 83 L 695 91 L 682 92"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="8"
      stroke-linejoin="round"
      opacity="0.14"
    />
    <path d="M 682 60 L 669 67 L 695 75 L 669 83 L 695 91 L 682 92" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-linejoin="round" />
    <rect x="742" y="64" width="28" height="26" rx="4" fill="var(--c-accent-2)" fill-opacity="0.08" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <line x1="682" y1="88" x2="742" y2="88" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <text x="682" y="22" text-anchor="middle" font-size="20" fill="var(--c-physics)">TMD 质量块</text>
    <text x="790" y="83" font-size="18" fill="var(--c-accent-2)">阻尼器</text>
    <text x="682" y="211" text-anchor="middle" font-size="19" fill="var(--c-text-dim)">调谐质量阻尼器</text>
  </svg>
</template>
