<!-- 第 3 页：单分子油膜模型——油膜体积 V、面积 S 与厚度 d。 -->
<script setup lang="ts">
const filmDots = Array.from({ length: 28 }, (_, i) => 84 + i * 14);
</script>

<template>
  <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ofm-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e40af" stop-opacity="0.55" />
        <stop offset="45%" stop-color="#0b2b4a" />
        <stop offset="100%" stop-color="#06192e" />
      </linearGradient>
      <linearGradient id="ofm-film" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="45%" stop-color="#f59e0b" />
        <stop offset="100%" stop-color="#b87516" />
      </linearGradient>
      <linearGradient id="ofm-drop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="100%" stop-color="#d18a1e" />
      </linearGradient>
    </defs>
    <!-- 水体 -->
    <rect x="50" y="150" width="420" height="100" rx="3" fill="url(#ofm-water)" />
    <path
      d="M50 150 Q 85 144 120 150 T 190 150 T 260 150 T 330 150 T 400 150 T 470 150 V 158 H50 Z"
      fill="#3b82f6"
      opacity="0.35"
    />
    <path d="M62 168 Q 96 164 130 168 M60 190 Q 90 186 120 190" stroke="#60a5fa" stroke-opacity="0.28" stroke-width="1.4" fill="none" />
    <!-- 单分子层 -->
    <g fill="url(#ofm-film)" stroke="#fde68a" stroke-opacity="0.4" stroke-width="0.8">
      <circle v-for="cx in filmDots" :key="cx" :cx="cx" cy="143" r="6.5" />
    </g>
    <line x1="50" y1="150" x2="470" y2="150" stroke="#60a5fa" stroke-opacity="0.75" stroke-width="1.6" />
    <text x="260" y="108" fill="var(--c-accent-light)" font-size="18" text-anchor="middle">单分子油膜</text>
    <path d="M292 114 L306 132" stroke="var(--c-accent)" stroke-opacity="0.8" stroke-width="1.1" stroke-dasharray="2 3" />
    <text x="260" y="204" fill="var(--c-text-dim)" font-size="17" text-anchor="middle">水面</text>
    <!-- d 标注 -->
    <line x1="470" y1="137" x2="470" y2="151" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <line x1="466" y1="137" x2="474" y2="137" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <line x1="466" y1="151" x2="474" y2="151" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <text x="483" y="149" fill="var(--c-accent-light)" font-family="KaTeX_Math" font-style="italic" font-size="22">d</text>
    <!-- S 标注 -->
    <line x1="50" y1="268" x2="50" y2="280" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <line x1="470" y1="268" x2="470" y2="280" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <CourseArrow :from="{ x: 54, y: 274 }" :to="{ x: 466, y: 274 }" stroke="var(--c-text-mute)" :stroke-width="1.4" :head-size="7" />
    <CourseArrow :from="{ x: 466, y: 274 }" :to="{ x: 54, y: 274 }" stroke="var(--c-text-mute)" :stroke-width="1.4" :head-size="7" />
    <text x="260" y="298" fill="var(--c-accent-light)" font-family="KaTeX_Math" font-style="italic" font-size="22" text-anchor="middle">S</text>
    <!-- V 标注 -->
    <path
      d="M112 44 C 104 56 97 64 97 72 A 15 15 0 0 0 127 72 C 127 64 120 56 112 44 Z"
      fill="url(#ofm-drop)"
      stroke="#fde68a"
      stroke-width="1.4"
    />
    <text x="140" y="68" fill="var(--c-accent-light)" font-family="KaTeX_Math" font-style="italic" font-size="23">V</text>
    <line x1="112" y1="91" x2="112" y2="126" stroke="var(--c-accent)" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M112 130 L107 120 L117 120 Z" fill="var(--c-accent)" />
    <text x="336" y="68" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="23" text-anchor="middle">V = S d</text>
  </svg>
</template>
