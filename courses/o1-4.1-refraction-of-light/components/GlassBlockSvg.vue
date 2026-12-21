<!-- 4.1 第 8 页：玻璃砖测折射率；O1、O2 与两组大头针均由 Snell 定律 n=1.5 实时计算 -->
<template>
  <svg viewBox="0 0 480 352" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gb-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.07" />
      </linearGradient>
    </defs>
    <rect x="150" y="110" width="200" height="130" rx="4" fill="url(#gb-glass)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
    <text x="164" y="140" fill="var(--c-text-dim)" font-size="20">玻璃砖</text>
    <g v-if="showConstruction">
      <line :x1="O1.x" y1="46" :x2="O1.x" y2="184" stroke="var(--c-text-mute)" stroke-width="1.6" stroke-dasharray="7 6" />
      <line :x1="O2.x" :y1="O2.y - 58" :x2="O2.x" :y2="O2.y + 58" stroke="var(--c-text-mute)" stroke-width="1.6" stroke-dasharray="7 6" />
      <CourseArrow :from="pinA" :to="O1" stroke="var(--c-accent)" :stroke-width="3" />
      <CourseArrow :from="O1" :to="O2" stroke="var(--c-accent-2)" :stroke-width="3" />
      <CourseArrow :from="O2" :to="pinD" stroke="var(--c-accent)" :stroke-width="3" />
      <path :d="arc1" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
      <path :d="arc2" fill="none" stroke="var(--c-accent-2)" stroke-width="2.2" />
      <text :x="theta1Label.x" :y="theta1Label.y" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="24" text-anchor="middle">
        θ<tspan font-size="15" dy="4">1</tspan>
      </text>
      <text :x="theta2Label.x" :y="theta2Label.y" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic" font-size="24" text-anchor="middle">
        θ<tspan font-size="15" dy="4">2</tspan>
      </text>
      <text :x="O1.x + 10" :y="O1.y - 7" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="21">O</text>
      <text :x="O2.x - 10" :y="O2.y + 24" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="21" text-anchor="end">O'</text>
      <text x="18" y="32" fill="var(--c-accent)" font-size="20">入射光线</text>
      <text :x="O1.x + 8" y="213" fill="var(--c-accent-2)" font-size="20" text-anchor="end">折射光线</text>
      <text x="372" y="300" fill="var(--c-accent)" font-size="20">出射光线</text>
    </g>
    <circle :cx="pinA.x" :cy="pinA.y" r="4.5" fill="var(--c-accent)" />
    <circle :cx="pinB.x" :cy="pinB.y" r="4.5" fill="var(--c-accent)" />
    <circle :cx="pinC.x" :cy="pinC.y" r="4.5" fill="var(--c-accent-2)" />
    <circle :cx="pinD.x" :cy="pinD.y" r="4.5" fill="var(--c-accent-2)" />
    <text :x="pinA.x - 10" :y="pinA.y - 5" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="22" text-anchor="end">A</text>
    <text :x="pinB.x - 10" :y="pinB.y - 5" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="22" text-anchor="end">B</text>
    <text :x="pinC.x + 10" :y="pinC.y + 6" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic" font-size="22">C</text>
    <text :x="pinD.x + 10" :y="pinD.y + 8" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic" font-size="22">D</text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Point {
  x: number;
  y: number;
}

const {
  theta1 = 42,
  nGlass = 1.5,
  showConstruction = false,
} = defineProps<{
  theta1?: number;
  nGlass?: number;
  showConstruction?: boolean;
}>();

const O1 = { x: 225, y: 110 };
const toRad = (deg: number): number => (deg * Math.PI) / 180;
const theta2 = computed(() => Math.asin(Math.sin(toRad(theta1)) / nGlass));

const points = computed(() => {
  const rad1 = toRad(theta1);
  const rad2 = theta2.value;
  const inside = 130 / Math.cos(rad2);
  const O2 = {
    x: O1.x + Math.sin(rad2) * inside,
    y: 240,
  };
  const back = (t: number): Point => ({
    x: O1.x - Math.sin(rad1) * t,
    y: O1.y - Math.cos(rad1) * t,
  });
  const forward = (t: number): Point => ({
    x: O2.x + Math.sin(rad1) * t,
    y: O2.y + Math.cos(rad1) * t,
  });
  return { O2, pinA: back(92), pinB: back(48), pinC: forward(50), pinD: forward(96) };
});
const O2 = computed(() => points.value.O2);
const pinA = computed(() => points.value.pinA);
const pinB = computed(() => points.value.pinB);
const pinC = computed(() => points.value.pinC);
const pinD = computed(() => points.value.pinD);

const arc1 = computed(() => {
  const r = 46;
  const rad = toRad(theta1);
  return `M ${O1.x} ${O1.y - r} A ${r} ${r} 0 0 0 ${O1.x - Math.sin(rad) * r} ${O1.y - Math.cos(rad) * r}`;
});
const arc2 = computed(() => {
  const r = 44;
  const rad = theta2.value;
  return `M ${O1.x} ${O1.y + r} A ${r} ${r} 0 0 0 ${O1.x + Math.sin(rad) * r} ${O1.y + Math.cos(rad) * r}`;
});
const theta1Label = computed(() => {
  const half = toRad(theta1 / 2);
  const r = 64;
  return { x: O1.x - Math.sin(half) * r, y: O1.y - Math.cos(half) * r + 6 };
});
const theta2Label = computed(() => {
  const half = theta2.value / 2;
  const r = 64;
  return { x: O1.x + Math.sin(half) * r, y: O1.y + Math.cos(half) * r + 6 };
});
</script>
