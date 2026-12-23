<template>
  <!-- 木块在桌面上向右滑动：滑动摩擦力沿接触面向左 -->
  <svg viewBox="0 0 320 230" class="fig-svg fig-md" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bs-ground-fade" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-text-dim)" stop-opacity="0" />
        <stop offset="18%" stop-color="var(--c-text-dim)" stop-opacity="0.9" />
        <stop offset="82%" stop-color="var(--c-text-dim)" stop-opacity="0.9" />
        <stop offset="100%" stop-color="var(--c-text-dim)" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="bs-wood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-accent-light) 36%, transparent)" />
        <stop offset="42%" stop-color="color-mix(in srgb, var(--c-accent) 24%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent) 9%, transparent)" />
      </linearGradient>
      <linearGradient id="bs-streak" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="var(--c-physics)" stop-opacity="0.5" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0" />
      </linearGradient>
    </defs>

    <!-- 地面接触面与粗糙斜剖线 -->
    <line x1="24" y1="176" x2="296" y2="176" stroke="url(#bs-ground-fade)" stroke-width="2.2" />
    <SurfaceHatch :from="{ x: 24, y: 176 }" :to="{ x: 296, y: 176 }" side="below" :thickness="12" :gap="48" />

    <!-- 向右滑动的速度线（拖在木块左侧，低透明度、无箭头） -->
    <g stroke="url(#bs-streak)" stroke-width="2.4" stroke-linecap="round">
      <line x1="84" y1="126" x2="46" y2="126" />
      <line x1="80" y1="144" x2="28" y2="144" />
      <line x1="84" y1="162" x2="52" y2="162" />
    </g>

    <!-- 木块与桌面的接触阴影 -->
    <ellipse cx="148" cy="177" rx="56" ry="3.4" fill="color-mix(in srgb, var(--c-bg-soft) 72%, transparent)" />

    <!-- 木块：木色渐变 + 顶缘高光 + 木纹 -->
    <rect x="92" y="112" width="112" height="64" rx="7" fill="url(#bs-wood)" stroke="var(--c-accent)" stroke-width="2.4" />
    <line x1="101" y1="118" x2="190" y2="118" stroke="color-mix(in srgb, var(--c-accent-light) 70%, transparent)" stroke-width="1.8" stroke-linecap="round" />
    <g stroke="color-mix(in srgb, var(--c-accent) 44%, transparent)" stroke-width="1.5" stroke-linecap="round" fill="none">
      <path d="M 104 136 q 12 -5 24 0 t 24 0 t 24 0" />
      <path d="M 112 156 q 10 -4 20 0 t 20 0 t 20 0" />
      <path d="M 168 136 q 6 -2 12 0" />
    </g>

    <!-- 滑动摩擦力（向左）与速度（向右） -->
    <CourseArrow :from="{ x: 148, y: 176 }" :to="{ x: 30, y: 176 }" stroke="var(--c-accent)" stroke-width="3.4" />
    <CourseArrow :from="{ x: 204, y: 144 }" :to="{ x: 288, y: 144 }" stroke="var(--c-physics)" stroke-width="3.4" />
    <text x="288" y="136" font-size="16" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic">v</text>
    <text x="32" y="162" font-size="16" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan dy="4" font-size="11">f</tspan>
    </text>
    <text x="148" y="214" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">木块在桌面上向右滑动</text>
  </svg>
</template>
