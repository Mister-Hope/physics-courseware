<script setup lang="ts">
// 第 4 页：电动机带动连杆，给弹簧振子施加周期性驱动力；showForce 时显示驱动力方向。
import { computed } from "vue";

const { showForce = true } = defineProps<{ showForce?: boolean }>();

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
    <line x1="52" y1="92" x2="118" y2="92" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-linecap="round" />
    <circle cx="85" cy="118" r="27" fill="var(--c-surface-solid)" stroke="var(--c-accent-2)" stroke-width="2.6" />
    <circle cx="85" cy="118" r="8" fill="var(--c-accent)" opacity="0.9" />
    <line x1="85" y1="118" x2="85" y2="144" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-linecap="round" />
    <line x1="85" y1="144" x2="155" y2="147" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-linecap="round" />
    <circle cx="85" cy="144" r="4" fill="var(--c-text-dim)" />
    <circle cx="155" cy="147" r="4" fill="var(--c-text-dim)" />
    <line x1="85" y1="144" x2="85" y2="170" stroke="var(--c-text-dim)" stroke-width="2.2" />
    <path :d="springPath" fill="none" stroke="var(--c-accent)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="400" y="118" width="64" height="52" rx="8" fill="var(--c-surface-solid)" stroke="var(--c-accent-2)" stroke-width="2.4" />
    <line x1="432" y1="118" x2="432" y2="170" stroke="var(--c-accent-2)" stroke-width="1" opacity="0.35" />
    <path d="M 55 100 A 32 32 0 0 1 84 86" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
    <polygon points="84,86 76,88 80,95" fill="var(--c-accent)" />
    <text x="85" y="208" text-anchor="middle" font-size="22" fill="var(--c-text-dim)">电动机</text>
    <text x="271" y="196" text-anchor="middle" font-size="22" fill="var(--c-text-dim)">弹簧</text>
    <text x="432" y="208" text-anchor="middle" font-size="22" fill="var(--c-text-dim)">物块</text>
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
