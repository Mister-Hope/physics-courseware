<script setup lang="ts">
import { computed, useId } from "vue";

const { trace = false } = defineProps<{ trace?: boolean }>();
const uid = useId();

// 第 6 页：注射器摆动、木板匀速拖过，墨汁在木板上留下的图样（正弦曲线，2 个周期）
const tracePath = computed((): string => {
  const points: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const x = 84 + (300 * i) / 200;
    const y = 248 + 13 * Math.sin((i / 200) * Math.PI * 4);
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M ${points.join(" L ")}`;
});
</script>

<template>
  <!-- 第 6 页：注射器漏出的墨汁在匀速拖动的木板上留下正弦图样；trace 为 true 时显示图样 -->
  <svg viewBox="0 0 420 320" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="墨汁图样实验示意图">
    <defs>
      <linearGradient :id="`it24-${uid}-glass`" x1="0" x2="1">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.3" stop-color="#cbd5e1" />
        <stop offset="0.55" stop-color="#64748b" />
        <stop offset="1" stop-color="#1e293b" />
      </linearGradient>
      <linearGradient :id="`it24-${uid}-metal`" x1="0" x2="1">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.5" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient :id="`it24-${uid}-ink`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#b4782a" />
      </linearGradient>
      <linearGradient :id="`it24-${uid}-board`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4b3a25" />
        <stop offset="0.5" stop-color="#3a2d1c" />
        <stop offset="1" stop-color="#261c11" />
      </linearGradient>
    </defs>
    <path
      d="M70 24 H290 M78 24 L70 16 M98 24 L90 16 M118 24 L110 16 M138 24 L130 16 M158 24 L150 16 M178 24 L170 16 M198 24 L190 16 M218 24 L210 16 M238 24 L230 16 M258 24 L250 16 M278 24 L270 16"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity=".4"
    />
    <line x1="70" y1="24" x2="290" y2="24" stroke="var(--c-text-dim)" stroke-width="3" stroke-linecap="round" />
    <circle cx="180" cy="24" r="5" fill="var(--c-text-dim)" />
    <line x1="180" y1="24" x2="180" y2="206" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 7" stroke-opacity=".4" />
    <line x1="180" y1="24" x2="180" y2="118" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
    <rect x="162" y="113" width="36" height="6" rx="3" :fill="`url(#it24-${uid}-metal)`" />
    <rect x="167" y="118" width="26" height="52" rx="4" :fill="`url(#it24-${uid}-glass)`" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <rect x="171" y="136" width="18" height="30" rx="2" :fill="`url(#it24-${uid}-ink)`" opacity="0.65" />
    <rect x="170" y="122" width="3" height="44" rx="1.5" fill="#fff" opacity="0.22" />
    <line x1="180" y1="118" x2="180" y2="130" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <polygon points="176,169 184,169 182,180 178,180" :fill="`url(#it24-${uid}-metal)`" />
    <line x1="180" y1="170" x2="180" y2="206" stroke="var(--c-text-dim)" stroke-width="2" stroke-linecap="round" />
    <circle cx="180" cy="210" r="6" fill="#f7c968" opacity="0.25" />
    <circle cx="180" cy="210" r="2.2" fill="#fde68a" opacity="0.9" />
    <text x="204" y="146" font-size="16" fill="var(--c-text-dim)">注射器</text>
    <rect x="70" y="222" width="330" height="52" rx="6" :fill="`url(#it24-${uid}-board)`" stroke="var(--c-border)" stroke-width="1.4" />
    <line x1="80" y1="225.5" x2="390" y2="225.5" stroke="#e2e8f0" stroke-width="1" opacity="0.18" />
    <path d="M 84 251 q 60 -2 120 0 t 120 0 t 80 0" fill="none" stroke="#d6b184" stroke-width="1" opacity="0.18" />
    <path d="M 92 262 q 70 2 140 0 t 140 0" fill="none" stroke="#d6b184" stroke-width="1" opacity="0.14" />
    <rect x="70" y="274" width="330" height="3" rx="1.5" fill="#000" opacity="0.28" />
    <text x="360" y="214" font-size="16" fill="var(--c-text-dim)">木板</text>
    <g v-if="trace">
      <path :d="tracePath" fill="none" stroke="var(--c-accent-2)" stroke-width="8" stroke-linecap="round" opacity="0.12" />
      <path :d="tracePath" fill="none" stroke="var(--c-accent-2)" stroke-width="2.6" stroke-linecap="round" />
    </g>
    <CourseArrow :from="{ x: 250, y: 294 }" :to="{ x: 350, y: 294 }" stroke="var(--c-accent)" :stroke-width="2.4" :head-size="11" />
    <text x="240" y="300" font-size="16" fill="var(--c-accent)" text-anchor="end">匀速拖动</text>
  </svg>
</template>
