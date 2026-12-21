<!--
  第 8 页：小球的实际运动轨迹——沿光滑杆在平衡位置两侧的一条直线。
  与 x-t 图像并置，纠正“图像就是轨迹”的误读。
-->
<script setup lang="ts">
const EQ = 210;
const AMP_PX = 150;
/** 静态示意取 x = 0.55A */
const BALL_X = EQ + 0.55 * AMP_PX;
</script>

<template>
  <svg viewBox="0 0 420 96" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="20" y1="52" x2="400" y2="52" stroke="var(--c-text-dim)" stroke-width="2.6" opacity="0.25" />
    <line :x1="EQ - AMP_PX" y1="52" :x2="EQ + AMP_PX" y2="52" stroke="var(--c-accent-2)" stroke-width="10" opacity="0.28" stroke-linecap="round" />
    <line :x1="EQ" y1="10" :x2="EQ" y2="88" stroke="var(--c-text-dim)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.65" />
    <text :x="EQ - 8" y="92" text-anchor="end" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="20">O</text>
    <circle :cx="BALL_X" cy="52" r="17" fill="rgba(226, 168, 70, 0.2)" stroke="var(--c-accent)" stroke-width="2.2" />
    <circle :cx="BALL_X - 5" cy="46" r="4" fill="var(--c-accent)" opacity="0.5" />
  </svg>
</template>
