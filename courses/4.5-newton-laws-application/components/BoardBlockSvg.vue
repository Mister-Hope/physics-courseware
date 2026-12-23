<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 9 页临界题：光滑水平面上的长木板 M 上放物块 m，水平恒力 F 拉木板；物块所受静摩擦力与整体加速度受 showForces 控制 -->
  <svg viewBox="0 0 400 240" width="100%" style="max-width: 440px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bb-board" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.55" />
        <stop offset="0.42" stop-color="var(--c-accent)" stop-opacity="0.45" />
        <stop offset="1" stop-color="var(--c-accent-glow)" stop-opacity="0.38" />
      </linearGradient>
      <linearGradient id="bb-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.55" />
        <stop offset="0.46" stop-color="var(--c-velocity)" stop-opacity="0.45" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.4" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 16, y: 190 }" :to="{ x: 384, y: 190 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <ellipse cx="182" cy="189" rx="130" ry="3.5" fill="#000" fill-opacity="0.28" />
    <rect
      x="56"
      y="158"
      width="252"
      height="26"
      rx="4"
      fill="url(#bb-board)"
      stroke="var(--c-accent-light)"
      stroke-width="2.4"
    />
    <line x1="68" y1="163.5" x2="296" y2="163.5" stroke="#fff" stroke-opacity="0.3" stroke-width="1.4" stroke-linecap="round" />
    <path d="M 142 168 C 162 164 178 172 198 168 S 254 164 272 168" fill="none" stroke="var(--c-accent-glow)" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round" />
    <path d="M 88 177 C 112 173 132 181 158 177 S 208 173 232 177" fill="none" stroke="var(--c-accent-glow)" stroke-opacity="0.42" stroke-width="1.2" stroke-linecap="round" />
    <rect
      x="128"
      y="114"
      width="64"
      height="44"
      rx="4"
      fill="url(#bb-block)"
      stroke="var(--c-velocity-light)"
      stroke-width="2.4"
    />
    <line x1="136" y1="120" x2="184" y2="120" stroke="#fff" stroke-opacity="0.34" stroke-width="1.6" stroke-linecap="round" />
    <text x="84" y="177" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">M</text>
    <text x="160" y="141" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">m</text>
    <CourseArrow :from="{ x: 308, y: 171 }" :to="{ x: 366, y: 171 }" stroke="var(--c-accent)" :stroke-width="3.2" label="F" :label-dx="4" :label-dy="-14" />
    <text x="330" y="213" font-size="12" fill="var(--c-text-dim)">光滑</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 160, y: 136 }" :to="{ x: 222, y: 136 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <text x="226" y="140" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-physics)">
        <tspan>F</tspan>
        <tspan dy="3" font-size="10">f</tspan>
      </text>
      <CourseArrow :from="{ x: 232, y: 96 }" :to="{ x: 280, y: 96 }" stroke="var(--c-velocity)" :stroke-width="2.8" label="a" :label-dx="4" :label-dy="-14" />
    </g>
  </svg>
</template>
