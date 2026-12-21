<script setup lang="ts">
import { computed } from "vue";

const { trace = false } = defineProps<{ trace?: boolean }>();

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
    <rect x="167" y="118" width="26" height="52" rx="4" fill="var(--c-bg-soft)" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <line x1="180" y1="118" x2="180" y2="130" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <line x1="180" y1="170" x2="180" y2="206" stroke="var(--c-text-dim)" stroke-width="2" stroke-linecap="round" />
    <text x="204" y="146" font-size="16" fill="var(--c-text-dim)">注射器</text>
    <rect x="70" y="222" width="330" height="52" rx="6" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="1.4" />
    <text x="360" y="214" font-size="16" fill="var(--c-text-dim)">木板</text>
    <g v-if="trace">
      <path :d="tracePath" fill="none" stroke="var(--c-accent-2)" stroke-width="2.6" stroke-linecap="round" />
    </g>
    <CourseArrow :from="{ x: 250, y: 294 }" :to="{ x: 350, y: 294 }" stroke="var(--c-accent)" :stroke-width="2.4" :head-size="11" />
    <text x="240" y="300" font-size="16" fill="var(--c-accent)" text-anchor="end">匀速拖动</text>
  </svg>
</template>
