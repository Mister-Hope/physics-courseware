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
    <defs>
      <linearGradient id="st21-rail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#2563eb" />
      </linearGradient>
      <radialGradient id="st21-ball" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.34" stop-color="#f6c968" />
        <stop offset="0.72" stop-color="#d99a33" />
        <stop offset="1" stop-color="#8a5a15" />
      </radialGradient>
      <radialGradient id="st21-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#f5c35a" stop-opacity="0.24" />
        <stop offset="1" stop-color="#f5c35a" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="20" y1="52" x2="400" y2="52" stroke="var(--c-text-dim)" stroke-width="2.6" opacity="0.25" />
    <line :x1="EQ - AMP_PX" y1="52" :x2="EQ + AMP_PX" y2="52" stroke="url(#st21-rail)" stroke-width="10" opacity="0.32" stroke-linecap="round" />
    <line :x1="EQ - AMP_PX + 4" y1="49.5" :x2="EQ + AMP_PX - 4" y2="49.5" stroke="#fff" stroke-width="1.2" opacity="0.22" stroke-linecap="round" />
    <line :x1="EQ" y1="10" :x2="EQ" y2="88" stroke="var(--c-text-dim)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.65" />
    <text :x="EQ - 8" y="92" text-anchor="end" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="20">O</text>
    <circle :cx="BALL_X" cy="52" r="36" fill="url(#st21-glow)" />
    <circle :cx="BALL_X" cy="52" r="17" fill="url(#st21-ball)" stroke="#f8d98d" stroke-width="1.6" />
    <ellipse :cx="BALL_X - 5.5" cy="45.5" rx="5" ry="3" :transform="`rotate(-28 ${BALL_X - 5.5} 45.5)`" fill="#fff" opacity="0.55" />
  </svg>
</template>
