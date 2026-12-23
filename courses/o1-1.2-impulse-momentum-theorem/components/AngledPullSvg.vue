<!-- 第 8 页：水平地面上的物体受斜向上恒力 F，力与水平方向成 θ 角；摩擦力点击后才出现。 -->
<template>
  <svg viewBox="0 0 480 270" width="480" height="270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="物体受斜向上、与水平方向成 θ 角的恒力 F">
    <defs>
      <linearGradient id="o12-pull-face" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#3b4a63" />
        <stop offset="0.55" stop-color="#27364b" />
        <stop offset="1" stop-color="#16202f" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 25, y: 220 }" :to="{ x: 455, y: 220 }" side="below" />
    <ellipse cx="180" cy="220" rx="48" ry="5" fill="#000" opacity="0.35" />
    <rect x="138" y="142" width="84" height="78" rx="5" fill="url(#o12-pull-face)" stroke="var(--c-border-glow)" stroke-width="2.2" />
    <rect x="142" y="146" width="76" height="3.5" rx="1.75" fill="#fff" opacity="0.14" />
    <line x1="232" y1="181" x2="350" y2="181" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-dasharray="7 6" />
    <path d="M 232 181 A 52 52 0 0 0 222.6 151.2" fill="none" stroke="var(--c-text-dim)" stroke-width="2" />
    <text x="248" y="165" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="27">θ</text>
    <CourseArrow :from="{ x: 180, y: 181 }" :to="{ x: 311, y: 89 }" stroke="var(--c-force)" :stroke-width="3.4" />
    <text x="260" y="122" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="29">F</text>
    <g v-if="showFriction">
      <CourseArrow :from="{ x: 180, y: 181 }" :to="{ x: 58, y: 181 }" stroke="var(--c-force)" :stroke-width="3.2" />
      <text x="72" y="207" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="27">F<tspan dy="6" font-size="19">f</tspan></text>
    </g>
  </svg>
</template>
<script setup lang="ts">
const { showFriction = false } = defineProps<{ showFriction?: boolean }>();
</script>
