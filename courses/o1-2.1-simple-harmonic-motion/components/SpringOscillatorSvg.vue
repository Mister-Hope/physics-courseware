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
    <!-- 固定端与光滑杆 -->
    <rect x="24" y="40" width="18" height="144" rx="2" fill="var(--c-text-dim)" opacity="0.35" />
    <g stroke="var(--c-text-dim)" stroke-width="1.6" opacity="0.4">
      <line x1="24" y1="50" x2="10" y2="62" />
      <line x1="24" y1="82" x2="10" y2="94" />
      <line x1="24" y1="114" x2="10" y2="126" />
      <line x1="24" y1="146" x2="10" y2="158" />
      <line x1="24" y1="178" x2="10" y2="190" />
    </g>
    <line x1="42" y1="112" x2="862" y2="112" stroke="var(--c-text-dim)" stroke-width="3" opacity="0.25" />
    <!-- 平衡位置的竖直虚线（在小球上下两段画出，避免压进小球里） -->
    <g stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.65">
      <line x1="400" y1="28" x2="400" y2="82" />
      <line x1="400" y1="142" x2="400" y2="200" />
    </g>
    <text x="400" y="22" text-anchor="middle" fill="var(--c-text-dim)" font-family="KaTeX_Main" font-size="20">平衡位置</text>
    <text x="388" y="210" text-anchor="end" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="26">O</text>
    <!-- 弹簧 -->
    <polyline :points="coils" fill="none" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-linejoin="round" />
    <!-- 小球 -->
    <circle :cx="ballX" :cy="ballY" :r="RADIUS" fill="rgba(226, 168, 70, 0.2)" stroke="var(--c-accent)" stroke-width="2.6" />
    <circle :cx="ballX - 8" :cy="ballY - 9" r="5" fill="var(--c-accent)" opacity="0.5" />
    <!-- 坐标轴 -->
    <g v-if="showAxis">
      <CourseArrow :from="{ x: 400, y: AXIS_Y }" :to="{ x: 854, y: AXIS_Y }" stroke="var(--c-text-dim)" stroke-width="1.8" />
      <text x="862" y="226" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="24">x</text>
    </g>
  </svg>
</template>
