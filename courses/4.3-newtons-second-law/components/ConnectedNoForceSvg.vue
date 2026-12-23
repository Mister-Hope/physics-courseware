<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 10 页 例④：光滑斜面上两物块用轻绳相连下滑，无外力时整体加速度为 a，绳中拉力 F_T 未知；两物块沿斜面向下的加速度箭头属分析标注，受 showForces 控制（默认不显示） -->
  <svg viewBox="0 0 380 260" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cn-wedge" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.42" />
        <stop offset="0.55" stop-color="var(--c-velocity)" stop-opacity="0.16" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="cn-block" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.68" />
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.32" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.12" />
      </linearGradient>
    </defs>
    <path
      d="M 60 220 L 340 220 L 340 70 Z"
      fill="url(#cn-wedge)"
      stroke="color-mix(in srgb, var(--c-velocity) 55%, transparent)"
      stroke-width="1.8"
    />
    <line x1="96" y1="215" x2="334" y2="87" stroke="var(--c-neutral-200)" stroke-width="1" stroke-linecap="round" opacity="0.16" />
    <SurfaceHatch :from="{ x: 52, y: 220 }" :to="{ x: 348, y: 220 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <path d="M 105 220 A 45 45 0 0 0 99.7 198.7" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text x="100" y="209" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-neutral-200)" text-anchor="middle">θ</text>
    <g transform="translate(60,220) rotate(-28.2)">
      <rect
        x="77"
        y="-30"
        width="46"
        height="30"
        rx="4"
        fill="url(#cn-block)"
        stroke="var(--c-accent)"
        stroke-width="2.2"
      />
      <rect
        x="177"
        y="-30"
        width="46"
        height="30"
        rx="4"
        fill="url(#cn-block)"
        stroke="var(--c-accent)"
        stroke-width="2.2"
      />
      <line x1="123" y1="-15" x2="177" y2="-15" stroke="var(--c-neutral-300)" stroke-width="1.6" />
    </g>
    <text x="126" y="136" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)" text-anchor="middle">
      m
      <tspan dy="3" font-size="10">2</tspan>
    </text>
    <text x="214" y="89" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)" text-anchor="middle">
      m
      <tspan dy="3" font-size="10">1</tspan>
    </text>
    <text x="156" y="116" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-accent)" text-anchor="start">
      F
      <tspan dy="3" font-size="10">T</tspan>
    </text>
    <text x="174" y="116" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-accent)" text-anchor="start">= ?</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 141, y: 160 }" :to="{ x: 104, y: 180 }" stroke="var(--c-physics)" :stroke-width="2.6" label="a" :label-dx="-2" :label-dy="20" />
      <CourseArrow :from="{ x: 229, y: 112 }" :to="{ x: 192, y: 132 }" stroke="var(--c-physics)" :stroke-width="2.6" label="a" :label-dx="-2" :label-dy="20" />
    </g>
    <text x="285" y="92" font-size="12" fill="var(--c-text-dim)" text-anchor="middle">光滑</text>
  </svg>
</template>
