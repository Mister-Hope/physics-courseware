<!-- 第 2 页：一滴水里有多少个分子——水滴与放大后的水分子示意。 -->
<script setup lang="ts">
const molecules = [
  { x: 296, y: 94, rot: -20 },
  { x: 342, y: 84, rot: 35 },
  { x: 388, y: 112, rot: -12 },
  { x: 300, y: 142, rot: 58 },
  { x: 350, y: 132, rot: -40 },
  { x: 392, y: 160, rot: 18 },
  { x: 326, y: 178, rot: 120 },
  { x: 284, y: 182, rot: -70 },
  { x: 366, y: 198, rot: -15 },
  { x: 304, y: 214, rot: 25 },
  { x: 398, y: 202, rot: 60 },
];
</script>

<template>
  <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="ms-drop" cx="34%" cy="26%" r="76%">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.55" />
        <stop offset="48%" stop-color="#3b82f6" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.5" />
      </radialGradient>
      <radialGradient id="ms-lens" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#12305e" stop-opacity="0.92" />
        <stop offset="68%" stop-color="#0b1e3d" stop-opacity="0.92" />
        <stop offset="100%" stop-color="#081428" stop-opacity="0.95" />
      </radialGradient>
      <radialGradient id="ms-o" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#b87516" />
      </radialGradient>
      <radialGradient id="ms-h" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#bfdbfe" />
        <stop offset="100%" stop-color="#3b82f6" />
      </radialGradient>
      <linearGradient id="ms-handle" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fbbf24" />
        <stop offset="100%" stop-color="#b87516" />
      </linearGradient>
      <clipPath id="ms-plus"><circle cx="330" cy="138" r="86" /></clipPath>
    </defs>
    <!-- 水滴 -->
    <path
      d="M86 42 C 62 84 40 112 40 142 A 46 46 0 0 0 132 142 C 132 112 110 84 86 42 Z"
      fill="url(#ms-drop)"
      stroke="#60a5fa"
      stroke-width="2.2"
    />
    <path d="M64 138 C 64 120 74 104 86 92" stroke="#dbeafe" stroke-opacity="0.7" stroke-width="6" stroke-linecap="round" />
    <ellipse cx="70" cy="152" rx="4.5" ry="8" fill="#dbeafe" opacity="0.28" transform="rotate(18 70 152)" />
    <text x="86" y="214" fill="var(--c-text-dim)" font-size="17" text-anchor="middle">一滴水</text>
    <text x="86" y="238" fill="var(--c-text-mute)" font-size="15" text-anchor="middle">
      直径约 10<tspan baseline-shift="super" font-size="11">−3</tspan> <tspan font-family="KaTeX_Main">mm</tspan>
    </text>
    <!-- 放大连接 -->
    <line x1="142" y1="140" x2="230" y2="140" stroke="var(--c-text-mute)" stroke-width="1.6" stroke-dasharray="6 5" />
    <path d="M232 140 L217 134 L217 146 Z" fill="var(--c-text-mute)" />
    <text x="184" y="128" fill="var(--c-text-dim)" font-size="16" text-anchor="middle">放大</text>
    <!-- 放大镜 -->
    <circle cx="330" cy="138" r="92" fill="#0a1426" stroke="var(--c-accent)" stroke-opacity="0.25" stroke-width="7" />
    <circle cx="330" cy="138" r="88" fill="url(#ms-lens)" stroke="var(--c-accent)" stroke-width="2.6" />
    <g clip-path="url(#ms-plus)">
      <g v-for="(m, i) in molecules" :key="i" :transform="`translate(${m.x} ${m.y}) rotate(${m.rot})`">
        <line x1="0" y1="0" x2="-9" y2="7" stroke="#1e40af" stroke-width="4" />
        <line x1="0" y1="0" x2="9" y2="7" stroke="#1e40af" stroke-width="4" />
        <circle cx="-9" cy="7" r="5.4" fill="url(#ms-h)" />
        <circle cx="9" cy="7" r="5.4" fill="url(#ms-h)" />
        <circle cx="0" cy="0" r="9.5" fill="url(#ms-o)" />
        <ellipse cx="-3" cy="-3.4" rx="2.8" ry="1.8" fill="#fff7d6" opacity="0.55" />
      </g>
    </g>
    <path d="M286 92 A 70 70 0 0 1 342 58" stroke="#ffffff" stroke-opacity="0.28" stroke-width="5" stroke-linecap="round" />
    <line x1="398" y1="206" x2="424" y2="236" stroke="var(--c-accent)" stroke-width="10" stroke-linecap="round" />
    <line x1="398" y1="206" x2="424" y2="236" stroke="url(#ms-handle)" stroke-width="6" stroke-linecap="round" />
    <text x="330" y="262" fill="var(--c-text-dim)" font-size="17" text-anchor="middle">
      分子直径约 10<tspan baseline-shift="super" font-size="12">−10</tspan> <tspan font-family="KaTeX_Main">m</tspan>
    </text>
  </svg>
</template>
