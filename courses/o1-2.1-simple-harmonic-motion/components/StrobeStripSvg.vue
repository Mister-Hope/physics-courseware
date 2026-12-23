<!--
  第 4 页左栏：频闪照相得到的 16 个小球位置（x = 4 sin(2.5πt) cm，T = 0.8 s，每 0.05 s 记一次）。
  只画一条杆、平衡位置虚线与一串“幽灵”小球；时间坐标在图 5 的 x-t 图像上建立。
-->
<script setup lang="ts">
const EQ = 250;
const SCALE = 42;
const ROD_Y = 56;

/** 一个周期 0.8 s，每 0.05 s 记一次 → 16 个位置 */
const spots = Array.from({ length: 16 }, (_, i) => {
  const t = i * 0.05;
  return {
    t,
    cx: EQ + 4 * Math.sin(2.5 * Math.PI * t) * SCALE,
    opacity: 0.3 + i * 0.033,
  };
});
</script>

<template>
  <svg viewBox="0 0 500 126" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="ss21-ghost" cx="0.36" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#fff3c4" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="#f5c35a" stop-opacity="0.5" />
        <stop offset="1" stop-color="#b06c1d" stop-opacity="0.18" />
      </radialGradient>
    </defs>
    <line x1="24" :y1="ROD_Y" x2="476" :y2="ROD_Y" stroke="var(--c-text-dim)" stroke-width="3" opacity="0.25" />
    <line x1="250" y1="12" x2="250" y2="98" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.65" />
    <text x="250" y="120" text-anchor="middle" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="22">O</text>
    <circle
      v-for="(spot, index) in spots"
      :key="index"
      :cx="spot.cx"
      :cy="ROD_Y"
      r="15"
      fill="url(#ss21-ghost)"
      stroke="var(--c-accent-light)"
      stroke-width="1.7"
      :opacity="spot.opacity"
    />
  </svg>
</template>
