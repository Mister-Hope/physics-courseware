<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 7 页 例②：物块在水平面上向右滑动，速度 v 画在物块右侧（常显）；点击后出受力：G 竖直向下 82、F_N 竖直向上 82、F_f 水平向左 52，
       三者都从物块几何中心 (165,176) 出发 —— 通常 mu < 1，所以 G、F_N 明显比 F_f 长（受力分析部分受 showForces 控制） -->
  <svg viewBox="0 0 360 272" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fric-block" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.62" />
        <stop offset="0.45" stop-color="var(--c-accent)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.2" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 12, y: 200 }" :to="{ x: 348, y: 200 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <rect
      x="120"
      y="152"
      width="90"
      height="48"
      rx="4"
      fill="url(#fric-block)"
      stroke="var(--c-accent)"
      stroke-width="2.2"
    />
    <line x1="130" y1="156" x2="202" y2="156" stroke="var(--c-neutral-50)" stroke-width="1.5" stroke-linecap="round" opacity="0.42" />
    <ellipse cx="165" cy="200" rx="48" ry="3.4" fill="#020617" opacity="0.32" />
    <text x="192" y="170" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-neutral-200)" text-anchor="middle">M</text>
    <CourseArrow :from="{ x: 222, y: 170 }" :to="{ x: 302, y: 170 }" stroke="var(--c-velocity)" :stroke-width="3" label="v" />
    <g v-if="showForces">
      <CourseArrow :from="{ x: 165, y: 176 }" :to="{ x: 165, y: 258 }" stroke="var(--c-force)" :stroke-width="3.5" />
      <text x="157" y="230" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-force)" text-anchor="end">
        <tspan>G</tspan>
        <tspan dx="4" font-size="12">= mg</tspan>
      </text>
      <CourseArrow :from="{ x: 165, y: 176 }" :to="{ x: 113, y: 176 }" stroke="var(--c-force)" :stroke-width="3.5" />
      <text x="105" y="172" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-force)" text-anchor="end">
        <tspan>F</tspan>
        <tspan dy="3" font-size="10">f</tspan>
      </text>
      <CourseArrow :from="{ x: 165, y: 176 }" :to="{ x: 165, y: 94 }" stroke="var(--c-physics)" :stroke-width="3.5" />
      <text x="176" y="102" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-physics)" text-anchor="start">
        <tspan>F</tspan>
        <tspan dy="3" font-size="10">N</tspan>
      </text>
    </g>
  </svg>
</template>
