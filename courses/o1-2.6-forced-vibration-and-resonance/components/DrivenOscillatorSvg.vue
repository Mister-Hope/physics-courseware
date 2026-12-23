<script setup lang="ts">
// 第 4 页：电动机带动连杆，给弹簧振子施加周期性驱动力；showForce 时显示驱动力方向。
import { computed, useId } from "vue";

const { showForce = true } = defineProps<{ showForce?: boolean }>();
const uid = useId();

const SPRING_START = 155;
const SPRING_END = 400;
const SPRING_Y = 147;

const springPath = computed(() => {
  const segments = 16;
  const step = (SPRING_END - SPRING_START) / segments;
  const points: string[] = [`M ${SPRING_START} ${SPRING_Y}`];
  for (let i = 1; i < segments; i += 1) {
    const x = SPRING_START + step * i;
    const y = SPRING_Y + (i % 2 === 1 ? -10 : 10);
    points.push(`L ${x.toFixed(1)} ${y}`);
  }
  points.push(`L ${SPRING_END} ${SPRING_Y}`);
  return points.join(" ");
});
</script>

<template>
  <svg viewBox="0 0 720 232" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient :id="`do26-${uid}-motor`" cx="34%" cy="28%" r="80%">
        <stop offset="0" stop-color="#3f6694" />
        <stop offset="0.6" stop-color="#233b5e" />
        <stop offset="1" stop-color="#101f35" />
      </radialGradient>
      <radialGradient :id="`do26-${uid}-hub`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <linearGradient :id="`do26-${uid}-block`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#375f8c" />
        <stop offset="0.55" stop-color="#1e3a5f" />
        <stop offset="1" stop-color="#12263e" />
      </linearGradient>
      <radialGradient :id="`do26-${uid}-blueglow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.22" />
        <stop offset="1" stop-color="#93c5fd" stop-opacity="0" />
      </radialGradient>
    </defs>
    <SurfaceHatch
      :from="{ x: 30, y: 170 }"
      :to="{ x: 690, y: 170 }"
      side="below"
      :thickness="10"
      :gap="24"
      color="var(--c-text-dim)"
      :line-width="2.2"
      :hatch-width="1.1"
    />
    <ellipse cx="85" cy="171" rx="32" ry="6" fill="#000" opacity="0.34" />
    <circle cx="85" cy="118" r="50" :fill="`url(#do26-${uid}-blueglow)`" />
    <line x1="52" y1="92" x2="118" y2="92" stroke="#94a3b8" stroke-width="3.6" stroke-linecap="round" />
    <line x1="55" y1="90" x2="115" y2="90" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity="0.4" />
    <circle cx="85" cy="118" r="27" :fill="`url(#do26-${uid}-motor)`" stroke="#93c5fd" stroke-width="2.6" />
    <circle cx="85" cy="118" r="20" fill="none" stroke="#93c5fd" stroke-width="1.4" opacity="0.45" />
    <circle cx="85" cy="118" r="8" :fill="`url(#do26-${uid}-hub)`" stroke="#fde68a" stroke-width="1.8" />
    <circle cx="83" cy="116" r="3" fill="#fff" opacity="0.55" />
    <line x1="85" y1="118" x2="85" y2="144" stroke="#cbd5e1" stroke-width="3.4" stroke-linecap="round" />
    <line x1="85" y1="144" x2="155" y2="147" stroke="#cbd5e1" stroke-width="3.4" stroke-linecap="round" />
    <circle cx="85" cy="144" r="5" fill="#e2a846" stroke="#fde68a" stroke-width="1.4" />
    <circle cx="155" cy="147" r="5" fill="#e2a846" stroke="#fde68a" stroke-width="1.4" />
    <line x1="85" y1="144" x2="85" y2="170" stroke="#94a3b8" stroke-width="2.8" />
    <path :d="springPath" fill="none" stroke="#e2a846" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.16" />
    <path :d="springPath" fill="none" stroke="#e9b248" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <path :d="springPath" fill="none" stroke="#fde68a" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7" />
    <ellipse cx="432" cy="172" rx="37" ry="6" fill="#000" opacity="0.36" />
    <rect x="400" y="118" width="64" height="52" rx="10" :fill="`url(#do26-${uid}-block)`" stroke="#93c5fd" stroke-width="2.4" />
    <rect x="407" y="124" width="50" height="6" rx="3" fill="#fff" opacity="0.2" />
    <rect x="407" y="158" width="50" height="4" rx="2" fill="#0f172a" opacity="0.35" />
    <line x1="432" y1="118" x2="432" y2="170" stroke="var(--c-accent-2)" stroke-width="1" opacity="0.35" />
    <path d="M 55 100 A 32 32 0 0 1 84 86" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
    <polygon points="84,86 76,88 80,95" fill="var(--c-accent)" />
    <text x="85" y="208" text-anchor="middle" font-size="22" fill="#cbd5e1">电动机</text>
    <text x="271" y="196" text-anchor="middle" font-size="22" fill="#cbd5e1">弹簧</text>
    <text x="432" y="208" text-anchor="middle" font-size="22" fill="#cbd5e1">物块</text>
    <g v-if="showForce">
      <CourseArrow :from="{ x: 178, y: 132 }" :to="{ x: 158, y: 132 }" stroke="var(--c-accent)" :stroke-width="3" :head-size="9" />
      <CourseArrow :from="{ x: 182, y: 132 }" :to="{ x: 202, y: 132 }" stroke="var(--c-accent)" :stroke-width="3" :head-size="9" />
      <text x="180" y="113" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent)">
        F<tspan font-size="15" dy="5">驱</tspan>
      </text>
      <text x="570" y="145" font-size="22" fill="var(--c-accent)">周期性驱动力</text>
    </g>
  </svg>
</template>
