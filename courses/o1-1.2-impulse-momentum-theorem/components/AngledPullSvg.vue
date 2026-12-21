<!-- 第 8 页：水平地面上的物体受斜向上恒力 F，力与水平方向成 θ 角；摩擦力点击后才出现。 -->
<template>
  <svg viewBox="0 0 480 270" width="480" height="270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="物体受斜向上、与水平方向成 θ 角的恒力 F">
    <SurfaceHatch :from="{ x: 25, y: 220 }" :to="{ x: 455, y: 220 }" side="below" />
    <rect x="138" y="142" width="84" height="78" rx="5" fill="var(--c-surface-solid)" stroke="var(--c-border-glow)" stroke-width="2.2" />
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
