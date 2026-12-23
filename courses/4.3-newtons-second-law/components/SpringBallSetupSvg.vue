<script setup lang="ts">
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 13 页：轻质托盘弹簧小球下落模型的情境图——竖直固定的轻弹簧托着向下凹（两端翘起）的轻质托盘，托盘正上方高 h 处有一个质量为 m 的小球；重力 G 属分析标注，受 showForces 控制（默认不显示） -->
  <svg viewBox="0 0 360 320" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="sbp-ball" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.32" stop-color="var(--c-velocity-light)" />
        <stop offset="0.72" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-velocity) 42%, #020617)" />
      </radialGradient>
      <radialGradient id="sbp-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="sbp-spring" x1="0" y1="193" x2="0" y2="264" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fff1c9" />
        <stop offset="0.45" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-accent) 55%, #7c3f00)" />
      </linearGradient>
      <linearGradient id="sbp-tray" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.78" />
        <stop offset="0.55" stop-color="var(--c-neutral-300)" stop-opacity="0.42" />
        <stop offset="1" stop-color="var(--c-neutral-500)" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="sbp-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-300)" stop-opacity="0.55" />
        <stop offset="1" stop-color="var(--c-neutral-500)" stop-opacity="0.6" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 20, y: 270 }" :to="{ x: 340, y: 270 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <rect
      x="160"
      y="264"
      width="40"
      height="6"
      rx="2"
      fill="url(#sbp-base)"
      stroke="color-mix(in srgb, var(--c-neutral-50) 55%, transparent)"
      stroke-width="1.6"
    />
    <path
      d="M 180 193 L 166 202 L 194 211 L 166 220 L 194 229 L 166 238 L 194 247 L 166 256 L 180 264"
      fill="none"
      stroke="url(#sbp-spring)"
      stroke-width="2.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M 180 193 L 166 202 L 194 211 L 166 220 L 194 229 L 166 238 L 194 247 L 166 256 L 180 264"
      fill="none"
      stroke="var(--c-neutral-50)"
      stroke-width="0.9"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.32"
      transform="translate(-0.7,-0.9)"
    />
    <path
      d="M 138 168 L 180 186 L 222 168 L 222 175 L 180 193 L 138 175 Z"
      fill="url(#sbp-tray)"
      stroke="var(--c-neutral-50)"
      stroke-width="2.2"
      stroke-linejoin="round"
    />
    <path d="M 146 169 L 180 184.5 L 214 169" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.3" stroke-linecap="round" opacity="0.4" />
    <line x1="184" y1="75" x2="240" y2="75" stroke="color-mix(in srgb, var(--c-text-dim) 70%, transparent)" stroke-width="1.8" />
    <line x1="224" y1="186" x2="240" y2="186" stroke="color-mix(in srgb, var(--c-text-dim) 70%, transparent)" stroke-width="1.8" />
    <line x1="234" y1="75" x2="234" y2="186" stroke="color-mix(in srgb, var(--c-text-dim) 75%, transparent)" stroke-width="1.8" stroke-dasharray="7 5" />
    <text
      x="246"
      y="131"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15"
      fill="var(--c-text)"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      h
    </text>
    <circle cx="180" cy="55" r="35" fill="url(#sbp-glow)" />
    <circle cx="180" cy="55" r="20" fill="url(#sbp-ball)" stroke="var(--c-velocity-light)" stroke-width="2.6" />
    <ellipse cx="173" cy="46.5" rx="6.2" ry="3.8" fill="var(--c-neutral-50)" opacity="0.42" transform="rotate(-28 173 46.5)" />
    <text x="180" y="51" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-text)" text-anchor="middle">m</text>
    <g v-if="showForces">
      <CourseArrow :from="{ x: 180, y: 55 }" :to="{ x: 180, y: 155 }" stroke="var(--c-force)" stroke-width="3.2" />
      <text
        x="164"
        y="105"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="15"
        fill="var(--c-force)"
        text-anchor="end"
        dominant-baseline="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        G
        <tspan font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-text-dim)" dx="4">= mg</tspan>
      </text>
    </g>
    <text x="130" y="182" font-size="13" fill="var(--c-neutral-300)" text-anchor="end">轻质托盘</text>
    <text x="212" y="232" font-size="13" fill="var(--c-neutral-300)">轻弹簧</text>
  </svg>
</template>
