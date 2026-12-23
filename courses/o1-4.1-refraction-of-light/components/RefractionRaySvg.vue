<!-- 4.1 光的折射：空气—介质界面的入射光线、折射光线、法线与两个角；所有几何由 Snell 定律实时计算 -->
<template>
  <svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rr-medium" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.20" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.06" />
      </linearGradient>
      <linearGradient id="rr-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bae6fd" stop-opacity="0.25" />
        <stop offset="0.3" stop-color="#60a5fa" stop-opacity="0.02" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.12" />
      </linearGradient>
      <radialGradient id="rr-point" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </radialGradient>
      <radialGradient id="rr-flare">
        <stop offset="0" stop-color="#fff7d6" stop-opacity="0.42" />
        <stop offset="0.42" stop-color="#fde68a" stop-opacity="0.15" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="rr-interface" gradientUnits="userSpaceOnUse" x1="0" y1="160" x2="480" y2="160">
        <stop offset="0" stop-color="#cbd5e1" stop-opacity="0.42" />
        <stop offset="0.42" stop-color="#7dd3fc" stop-opacity="0.5" />
        <stop offset="0.5" stop-color="#f8fafc" stop-opacity="0.95" />
        <stop offset="0.58" stop-color="#7dd3fc" stop-opacity="0.5" />
        <stop offset="1" stop-color="#cbd5e1" stop-opacity="0.42" />
      </linearGradient>
    </defs>
    <rect x="0" y="160" width="480" height="160" fill="url(#rr-medium)" />
    <rect x="0" y="160" width="480" height="160" fill="url(#rr-sheen)" />
    <path d="M 18 164 q 20 -6 40 0 t 40 0 M 354 164 q 22 -6 44 0 t 44 0" fill="none" stroke="#7dd3fc" stroke-width="1.3" opacity="0.32" />
    <ellipse cx="240" cy="304" rx="150" ry="8" fill="#3b82f6" opacity="0.12" />
    <line x1="0" y1="160" x2="480" y2="160" stroke="var(--c-neutral-300)" stroke-width="1.8" opacity="0.45" />
    <line x1="0" y1="160" x2="480" y2="160" stroke="url(#rr-interface)" stroke-width="1.8" />
    <circle cx="240" cy="160" r="44" fill="url(#rr-flare)" />
    <line x1="0" y1="162.5" x2="480" y2="162.5" stroke="#7dd3fc" stroke-width="1.1" opacity="0.28" />
    <line x1="240" y1="18" x2="240" y2="302" stroke="var(--c-text-mute)" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.9" />
    <text x="18" y="34" fill="var(--c-text-dim)" font-size="20">空气</text>
    <text x="18" y="188" fill="var(--c-text-dim)" font-size="20">{{ mediumLabel }}</text>
    <text v-if="showRayLabels" x="250" y="34" fill="var(--c-text-dim)" font-size="19">法线</text>
    <line :x1="incidentStart.x" :y1="incidentStart.y" :x2="O.x" :y2="O.y" stroke="#e2a846" stroke-width="9" stroke-linecap="round" opacity="0.12" />
    <line
      v-if="showRefracted"
      :x1="O.x"
      :y1="O.y"
      :x2="refractedEnd.x"
      :y2="refractedEnd.y"
      stroke="#60a5fa"
      stroke-width="9"
      stroke-linecap="round"
      opacity="0.13"
    />
    <path :d="arcIncident" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
    <path v-if="showRefracted" :d="arcRefracted" fill="none" stroke="var(--c-accent-2)" stroke-width="2.2" />
    <g v-if="showRefracted">
      <CourseArrow :from="O" :to="refractedEnd" stroke="var(--c-accent-2)" :stroke-width="3" />
      <text v-if="showRayLabels" :x="refractedLabel.x" :y="refractedLabel.y" fill="var(--c-accent-2)" font-size="20">折射光线</text>
    </g>
    <CourseArrow :from="incidentStart" :to="O" stroke="var(--c-accent)" :stroke-width="3" />
    <text v-if="showRayLabels" :x="incidentLabel.x" :y="incidentLabel.y" fill="var(--c-accent)" font-size="20" text-anchor="end">入射光线</text>
    <circle cx="240" cy="160" r="12" fill="#f8fafc" opacity="0.08" />
    <circle cx="240" cy="160" r="4.8" fill="url(#rr-point)" stroke="#f8fafc" stroke-width="1" />
    <text x="249" y="181" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="22">O</text>
    <text
      v-if="showAngle1"
      :x="theta1Label.x"
      :y="theta1Label.y"
      fill="var(--c-accent)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      text-anchor="middle"
    >
      θ<tspan font-size="16" dy="4">1</tspan>
    </text>
    <text
      v-if="showRefracted && showAngle2"
      :x="theta2Label.x"
      :y="theta2Label.y"
      fill="var(--c-accent-2)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      text-anchor="middle"
    >
      θ<tspan font-size="16" dy="4">2</tspan>
    </text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

type Direction = "air-to-water" | "water-to-air";

const {
  direction = "air-to-water",
  theta1 = 50,
  n1 = 1,
  n2 = 1.33,
  mediumLabel = "水",
  showRefracted = true,
  showAngle1 = true,
  showAngle2 = true,
  showRayLabels = true,
} = defineProps<{
  direction?: Direction;
  theta1?: number;
  n1?: number;
  n2?: number;
  mediumLabel?: string;
  showRefracted?: boolean;
  showAngle1?: boolean;
  showAngle2?: boolean;
  showRayLabels?: boolean;
}>();

const O = { x: 240, y: 160 };
const L = 132;
const toRad = (deg: number): number => (deg * Math.PI) / 180;
const toDeg = (rad: number): number => (rad * 180) / Math.PI;
const clampSin = (v: number): number => Math.min(1, Math.max(-1, v));

const theta2 = computed(() => toDeg(Math.asin(clampSin((n1 * Math.sin(toRad(theta1))) / n2))));
const downward = computed(() => direction === "air-to-water");
const incidentStart = computed(() => {
  const rad = toRad(theta1);
  return {
    x: O.x - Math.sin(rad) * L,
    y: O.y + (downward.value ? -Math.cos(rad) * L : Math.cos(rad) * L),
  };
});
const refractedEnd = computed(() => {
  const rad = toRad(theta2.value);
  return {
    x: O.x + Math.sin(rad) * L,
    y: O.y + (downward.value ? Math.cos(rad) * L : -Math.cos(rad) * L),
  };
});
const arcIncident = computed(() => {
  const r = 48;
  const rad = toRad(theta1);
  const from = { x: O.x, y: O.y + (downward.value ? -r : r) };
  const to = {
    x: O.x - Math.sin(rad) * r,
    y: O.y + (downward.value ? -Math.cos(rad) * r : Math.cos(rad) * r),
  };
  return `M ${from.x} ${from.y} A ${r} ${r} 0 0 ${downward.value ? 0 : 1} ${to.x} ${to.y}`;
});
const arcRefracted = computed(() => {
  const r = 46;
  const rad = toRad(theta2.value);
  const from = { x: O.x, y: O.y + (downward.value ? r : -r) };
  const to = {
    x: O.x + Math.sin(rad) * r,
    y: O.y + (downward.value ? Math.cos(rad) * r : -Math.cos(rad) * r),
  };
  return `M ${from.x} ${from.y} A ${r} ${r} 0 0 ${downward.value ? 0 : 1} ${to.x} ${to.y}`;
});
const incidentLabel = computed(() => {
  const p = incidentStart.value;
  return { x: p.x - 10, y: p.y + (downward.value ? 6 : 28) };
});
const refractedLabel = computed(() => {
  const p = refractedEnd.value;
  return { x: p.x + 12, y: p.y + (downward.value ? 8 : -2) };
});
const theta1Label = computed(() => {
  const half = toRad(theta1 / 2);
  const r = 67;
  return {
    x: O.x - Math.sin(half) * r,
    y: O.y + (downward.value ? -Math.cos(half) * r : Math.cos(half) * r) + 5,
  };
});
const theta2Label = computed(() => {
  const half = toRad(theta2.value / 2);
  const r = 66;
  return {
    x: O.x + Math.sin(half) * r,
    y: O.y + (downward.value ? Math.cos(half) * r : -Math.cos(half) * r) + 5,
  };
});
</script>
