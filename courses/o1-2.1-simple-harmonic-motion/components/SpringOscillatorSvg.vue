<!--
  水平弹簧振子（第 3、7、8 页共用）。
  x：小球相对平衡位置的位移，单位取振幅 A（-1 ~ 1，正方向向右）。
  只画题目本身要看清的东西：墙、光滑杆、弹簧、小球、平衡位置与 x 轴；力/速度箭头留给 2.2、2.3。
-->
<script setup lang="ts">
import { computed } from "vue";

const { x = 0, showAxis = true } = defineProps<{
  /** 相对平衡位置的位移（以振幅为单位） */
  x?: number;
  /** 是否画出坐标轴与 x 标注 */
  showAxis?: boolean;
}>();

const EQ = 400;
const SCALE = 190;
const AXIS_Y = 218;
const ballX = computed(() => EQ + x * SCALE);
const ballY = 112;
const RADIUS = 27;

/** 弹簧右端（小球左侧的挂钩处） */
const springEnd = computed(() => ballX.value - RADIUS);
/** 弹簧圈数固定，长度随小球位置变化；形状完全由几何推出，不随 x 写死 */
const coils = computed(() => {
  const start = 46;
  const end = springEnd.value;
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
      <linearGradient id="so21-metal" x1="0" x2="1">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.45" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="so21-rail" x1="0" x2="1">
        <stop offset="0" stop-color="#334155" stop-opacity="0.35" />
        <stop offset="0.5" stop-color="#cbd5e1" stop-opacity="0.72" />
        <stop offset="1" stop-color="#475569" stop-opacity="0.32" />
      </linearGradient>
      <linearGradient id="so21-spring" x1="0" x2="1">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.5" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <radialGradient id="so21-ball" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient id="so21-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 固定端与光滑杆 -->
    <rect x="24" y="40" width="18" height="144" rx="3" fill="url(#so21-metal)" opacity="0.88" />
    <g stroke="var(--c-text-dim)" stroke-width="1.6" opacity="0.4">
      <line x1="24" y1="50" x2="10" y2="62" />
      <line x1="24" y1="82" x2="10" y2="94" />
      <line x1="24" y1="114" x2="10" y2="126" />
      <line x1="24" y1="146" x2="10" y2="158" />
      <line x1="24" y1="178" x2="10" y2="190" />
    </g>
    <line x1="42" y1="112" x2="862" y2="112" stroke="url(#so21-rail)" stroke-width="3.4" />
    <line x1="42" y1="120" x2="862" y2="120" stroke="#0f172a" stroke-width="2" opacity="0.35" />
    <!-- 平衡位置的竖直虚线（在小球上下两段画出，避免压进小球里） -->
    <g stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.65">
      <line x1="400" y1="28" x2="400" y2="82" />
      <line x1="400" y1="142" x2="400" y2="200" />
    </g>
    <text x="400" y="22" text-anchor="middle" fill="var(--c-text-dim)" font-family="KaTeX_Main" font-size="20">平衡位置</text>
    <text x="388" y="210" text-anchor="end" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="26">O</text>
    <!-- 弹簧 -->
    <polyline :points="coils" fill="none" stroke="url(#so21-spring)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" />
    <!-- 小球 -->
    <circle :cx="ballX" :cy="ballY" r="48" fill="url(#so21-glow)" />
    <ellipse :cx="ballX" :cy="ballY + 40" rx="32" ry="6" fill="#000" opacity="0.35" />
    <circle :cx="ballX" :cy="ballY" :r="RADIUS" fill="url(#so21-ball)" stroke="#fde68a" stroke-width="1.8" />
    <ellipse :cx="ballX - 8" :cy="ballY - 10" rx="9" ry="5.5" :transform="`rotate(-28 ${ballX} ${ballY})`" fill="#fff" opacity="0.5" />
    <!-- 坐标轴 -->
    <g v-if="showAxis">
      <CourseArrow :from="{ x: 400, y: AXIS_Y }" :to="{ x: 854, y: AXIS_Y }" stroke="var(--c-text-dim)" stroke-width="1.8" />
      <text x="862" y="226" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="24">x</text>
    </g>
  </svg>
</template>
