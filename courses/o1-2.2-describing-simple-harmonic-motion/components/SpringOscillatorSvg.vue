<!--
  水平弹簧振子（第 2、3 页共用）。
  M′、O、M 依次是左端最大位移处、平衡位置、右端最大位移处；showAmplitude 时画出两段 A。
-->
<script setup lang="ts">
import { computed, useId } from "vue";

const { showAmplitude = false } = defineProps<{ showAmplitude?: boolean }>();
const uid = useId();

const EQ = 400;
const SCALE = 190;
const AXIS_Y = 218;
const ballX = EQ;
const ballY = 112;
const RADIUS = 27;
const LEFT = EQ - SCALE;
const RIGHT = EQ + SCALE;

/** 弹簧圈数固定，长度随小球位置变化；形状完全由几何推出，不随页面写死 */
const coils = computed(() => {
  const start = 46;
  const end = ballX - RADIUS;
  const n = 14;
  const step = (end - start) / n;
  const pts: string[] = [`${start},${ballY}`];

  for (let i = 0; i < n; i += 1) {
    const px = start + step * (i + 0.5);
    const py = i % 2 === 0 ? ballY - 22 : ballY + 22;
    pts.push(`${px.toFixed(1)},${py}`);
  }

  pts.push(`${end.toFixed(1)},${ballY}`);
  return pts.join(" ");
});
</script>

<template>
  <svg viewBox="0 0 900 250" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`so22-${uid}-metal`" x1="0" x2="1">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.45" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient :id="`so22-${uid}-rail`" x1="0" x2="1">
        <stop offset="0" stop-color="#334155" stop-opacity="0.35" />
        <stop offset="0.5" stop-color="#cbd5e1" stop-opacity="0.72" />
        <stop offset="1" stop-color="#475569" stop-opacity="0.32" />
      </linearGradient>
      <linearGradient :id="`so22-${uid}-spring`" x1="0" x2="1">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.5" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <radialGradient :id="`so22-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`so22-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 固定端与光滑杆 -->
    <rect x="24" y="40" width="18" height="144" rx="3" :fill="`url(#so22-${uid}-metal)`" opacity="0.88" />
    <rect x="27" y="44" width="4" height="136" rx="2" fill="#cbd5e1" opacity="0.5" />
    <g stroke="var(--c-text-dim)" stroke-width="1.6" opacity="0.4">
      <line x1="24" y1="50" x2="10" y2="62" />
      <line x1="24" y1="82" x2="10" y2="94" />
      <line x1="24" y1="114" x2="10" y2="126" />
      <line x1="24" y1="146" x2="10" y2="158" />
      <line x1="24" y1="178" x2="10" y2="190" />
    </g>
    <line x1="42" y1="112" x2="862" y2="112" :stroke="`url(#so22-${uid}-rail)`" stroke-width="3.4" />
    <line x1="42" y1="120" x2="862" y2="120" stroke="#0f172a" stroke-width="2" opacity="0.35" />
    <!-- M′、O、M 三处位置的竖直虚线（平衡位置处避开小球） -->
    <g stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.65">
      <line :x1="LEFT" y1="40" :x2="LEFT" y2="200" />
      <line :x1="RIGHT" y1="40" :x2="RIGHT" y2="200" />
      <line :x1="EQ" y1="40" :x2="EQ" y2="82" />
      <line :x1="EQ" y1="142" :x2="EQ" y2="200" />
    </g>
    <text :x="LEFT" y="30" text-anchor="middle" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">M′</text>
    <text :x="EQ" y="30" text-anchor="middle" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">O</text>
    <text :x="RIGHT" y="30" text-anchor="middle" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">M</text>
    <!-- 弹簧 -->
    <polyline :points="coils" fill="none" :stroke="`url(#so22-${uid}-spring)`" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" />
    <!-- 小球 -->
    <circle :cx="ballX" :cy="ballY" r="48" :fill="`url(#so22-${uid}-glow)`" />
    <ellipse :cx="ballX" :cy="ballY + 40" rx="32" ry="6" fill="#000" opacity="0.35" />
    <circle :cx="ballX" :cy="ballY" :r="RADIUS" :fill="`url(#so22-${uid}-ball)`" stroke="#fde68a" stroke-width="1.8" />
    <ellipse :cx="ballX - 8" :cy="ballY - 10" rx="9" ry="5.5" :transform="`rotate(-28 ${ballX} ${ballY})`" fill="#fff" opacity="0.5" />
    <!-- 振幅：O 到 M′、O 到 M 的两段距离都是 A -->
    <g v-if="showAmplitude">
      <CourseArrow :from="{ x: EQ, y: 66 }" :to="{ x: LEFT, y: 66 }" stroke="var(--c-accent)" :stroke-width="2.2" :head-size="8" />
      <CourseArrow :from="{ x: EQ, y: 66 }" :to="{ x: RIGHT, y: 66 }" stroke="var(--c-accent)" :stroke-width="2.2" :head-size="8" />
      <text :x="(EQ + LEFT) / 2" y="58" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="22">A</text>
      <text :x="(EQ + RIGHT) / 2" y="58" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="22">A</text>
    </g>
    <!-- 坐标轴 -->
    <CourseArrow :from="{ x: EQ, y: AXIS_Y }" :to="{ x: 854, y: AXIS_Y }" stroke="var(--c-text-dim)" :stroke-width="1.8" />
    <text x="862" y="226" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="24">x</text>
  </svg>
</template>
