<!-- 4.2 第 4 页：从光密介质射向空气，折射角等于 90° 时的临界角光路；角度由 sin C = 1/n 计算 -->
<template>
  <svg viewBox="0 0 440 390" width="440" height="390" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="critical-medium-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.24" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.07" />
      </linearGradient>
    </defs>
    <rect x="0" y="175" width="440" height="215" fill="url(#critical-medium-bg)" />
    <line x1="20" y1="175" x2="420" y2="175" stroke="var(--c-neutral-300)" stroke-width="2" opacity="0.72" />
    <line x1="175" y1="20" x2="175" y2="366" stroke="var(--c-text-mute)" stroke-width="1.8" stroke-dasharray="8 8" opacity="0.9" />
    <text x="22" y="40" fill="var(--c-text-dim)" font-size="26">空气</text>
    <text x="22" y="368" fill="var(--c-text-dim)" font-size="26">{{ mediumLabel }}</text>
    <path :d="angleArc" fill="none" stroke="var(--c-accent)" stroke-width="2.4" />
    <CourseArrow :from="source" :to="O" stroke="var(--c-accent)" :stroke-width="3.4" />
    <CourseArrow :from="O" :to="refractedEnd" stroke="var(--c-physics)" :stroke-width="3.4" />
    <path :d="rightAngleArc" fill="none" stroke="var(--c-text)" stroke-width="2.2" opacity="0.82" />
    <circle :cx="O.x" :cy="O.y" r="4.5" fill="var(--c-text)" />
    <text :x="cLabel.x" :y="cLabel.y" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="31" text-anchor="middle">C</text>
    <text :x="rightLabel.x" :y="rightLabel.y" fill="var(--c-text)" font-family="KaTeX_Main" font-size="25" text-anchor="middle">90°</text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { n = 1.5, mediumLabel = "玻璃" } = defineProps<{ n?: number; mediumLabel?: string }>();

const O = { x: 175, y: 175 };
const toRad = (deg: number): number => (deg * Math.PI) / 180;
const toDeg = (rad: number): number => (rad * 180) / Math.PI;
const polar = (radius: number, angleDeg: number): { x: number; y: number } => ({
  x: O.x + radius * Math.cos(toRad(angleDeg)),
  y: O.y + radius * Math.sin(toRad(angleDeg)),
});
const criticalRad = computed(() => Math.asin(Math.min(1, 1 / Math.max(1, n))));
const criticalDeg = computed(() => toDeg(criticalRad.value));
const source = computed(() => ({
  x: O.x - 140 * Math.sin(criticalRad.value),
  y: O.y + 140 * Math.cos(criticalRad.value),
}));
const refractedEnd = { x: O.x + 186, y: O.y };
const angleArc = computed(() => {
  const a = polar(48, 90);
  const b = polar(48, 90 + criticalDeg.value);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 48 48 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
});
const rightAngleArc = computed(() => {
  const a = polar(50, -90);
  const b = polar(50, 0);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 50 50 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
});
const cLabel = computed(() => {
  const p = polar(74, 90 + criticalDeg.value / 2);
  return { x: p.x, y: p.y + 8 };
});
const rightLabel = computed(() => {
  const p = polar(76, -45);
  return { x: p.x, y: p.y + 8 };
});
</script>
