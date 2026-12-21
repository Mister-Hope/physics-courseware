<!-- 4.2 第 5 页：等腰直角棱镜中的全反射；反射点、法线与 45° 入射角按真实几何画出，随点击分步显示 -->
<template>
  <svg viewBox="0 0 480 430" width="480" height="430" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="prism-glass-fill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.25" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.10" />
      </linearGradient>
    </defs>
    <polygon points="155,90 155,355 420,355" fill="url(#prism-glass-fill)" stroke="#93c5fd" stroke-width="2.6" stroke-linejoin="round" />
    <polyline points="155,337 173,337 173,355" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.8" />
    <text x="305" y="310" fill="#93c5fd" font-size="25">玻璃</text>
    <text x="20" y="156" fill="var(--c-accent)" font-size="24">入射光</text>
    <CourseArrow :from="{ x: 28, y: 175 }" :to="{ x: 240, y: 175 }" stroke="var(--c-accent)" :stroke-width="3.4" />
    <g v-if="step >= 1">
      <line x1="206" y1="209" x2="274" y2="141" stroke="var(--c-text-dim)" stroke-width="2" stroke-dasharray="7 7" opacity="0.92" />
      <path d="M 210.3 204.7 A 42 42 0 0 1 198 175" fill="none" stroke="var(--c-accent)" stroke-width="2.4" />
      <text x="183" y="207" fill="var(--c-accent)" font-family="KaTeX_Main" font-size="24" text-anchor="middle">45°</text>
      <CourseArrow :from="{ x: 240, y: 175 }" :to="{ x: 240, y: 355 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
      <text x="252" y="272" fill="var(--c-velocity)" font-size="24">反射光</text>
    </g>
    <g v-if="step >= 2">
      <CourseArrow :from="{ x: 240, y: 355 }" :to="{ x: 240, y: 412 }" stroke="var(--c-physics)" :stroke-width="3.4" />
      <text x="252" y="397" fill="var(--c-physics)" font-size="24">出射光</text>
    </g>
    <circle cx="240" cy="175" r="4.1" fill="var(--c-text)" />
  </svg>
</template>

<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();
</script>
