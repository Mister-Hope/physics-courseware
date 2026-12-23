<template>
  <!-- 封面装饰（滑动摩擦）：木纹物块在粗糙地面上向右滑，滑动摩擦力 F_f 沿地面向左，v 向右 -->
  <svg viewBox="0 0 240 160" width="320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="covf-ground" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0.12" />
        <stop offset="50%" stop-color="currentColor" stop-opacity="0.6" />
        <stop offset="100%" stop-color="currentColor" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id="covf-block" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-accent-light) 34%, transparent)" />
        <stop offset="48%" stop-color="color-mix(in srgb, var(--c-accent) 20%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent) 8%, transparent)" />
      </linearGradient>
      <linearGradient id="covf-streak" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.55" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </linearGradient>
    </defs>

    <!-- 地面：渐隐主干线 + 粗糙斜剖线 -->
    <line x1="10" y1="132" x2="230" y2="132" stroke="url(#covf-ground)" stroke-width="2.4" stroke-linecap="round" />
    <g stroke="currentColor" stroke-width="1" opacity="0.28" stroke-linecap="round">
      <line x1="32" y1="133" x2="21" y2="146" />
      <line x1="72" y1="133" x2="61" y2="146" />
      <line x1="112" y1="133" x2="101" y2="146" />
      <line x1="152" y1="133" x2="141" y2="146" />
      <line x1="192" y1="133" x2="181" y2="146" />
    </g>

    <!-- 滑动尾迹（速度线，自左向右渐隐） -->
    <g stroke="url(#covf-streak)" stroke-width="2.2" stroke-linecap="round">
      <line x1="68" y1="88" x2="36" y2="88" />
      <line x1="62" y1="102" x2="20" y2="102" />
      <line x1="68" y1="116" x2="42" y2="116" />
    </g>

    <!-- 地面接触阴影 -->
    <ellipse cx="120" cy="133.5" rx="46" ry="3.2" fill="color-mix(in srgb, var(--c-bg-soft) 70%, transparent)" />

    <!-- 物块：木色渐变 + 顶缘高光 + 木纹 -->
    <rect x="76" y="74" width="88" height="58" rx="7" fill="url(#covf-block)" stroke="var(--c-accent)" stroke-width="2.4" />
    <line x1="84" y1="79.5" x2="150" y2="79.5" stroke="color-mix(in srgb, var(--c-accent-light) 70%, transparent)" stroke-width="1.6" stroke-linecap="round" />
    <g stroke="color-mix(in srgb, var(--c-accent) 42%, transparent)" stroke-width="1.4" stroke-linecap="round" fill="none">
      <path d="M 88 96 q 10 -4 20 0 t 20 0" />
      <path d="M 100 116 q 8 -3 16 0 t 16 0" />
      <path d="M 140 96 q 5 -2 10 0" />
    </g>

    <!-- 滑动摩擦力（沿接触面向左）与速度（向右） -->
    <CourseArrow :from="{ x: 120, y: 132 }" :to="{ x: 32, y: 132 }" stroke="var(--c-accent)" stroke-width="3.2" />
    <CourseArrow :from="{ x: 104, y: 54 }" :to="{ x: 182, y: 54 }" stroke="var(--c-velocity)" stroke-width="3.2" />
    <text x="30" y="123" font-size="16" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan dy="4" font-size="10">f</tspan>
    </text>
    <text x="188" y="60" font-size="16" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic">v</text>
  </svg>
</template>
