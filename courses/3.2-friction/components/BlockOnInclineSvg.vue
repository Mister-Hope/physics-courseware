<template>
  <!-- 斜面上的物块：有下滑趋势，静摩擦力沿斜面向上 -->
  <svg viewBox="0 45 300 170" class="fig-svg fig-md" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="boi-wedge" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-300) 26%, transparent)" />
        <stop offset="55%" stop-color="color-mix(in srgb, var(--c-neutral-600) 30%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-800) 52%, transparent)" />
      </linearGradient>
      <linearGradient id="boi-wood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-accent-light) 40%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent) 12%, transparent)" />
      </linearGradient>
      <linearGradient id="boi-ground" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-text-dim)" stop-opacity="0" />
        <stop offset="16%" stop-color="var(--c-text-dim)" stop-opacity="0.85" />
        <stop offset="84%" stop-color="var(--c-text-dim)" stop-opacity="0.85" />
        <stop offset="100%" stop-color="var(--c-text-dim)" stop-opacity="0" />
      </linearGradient>
    </defs>

    <!-- 水平地面：渐隐主干线 + 斜剖线 -->
    <line x1="22" y1="196" x2="278" y2="196" stroke="url(#boi-ground)" stroke-width="2" />
    <SurfaceHatch :from="{ x: 24, y: 196 }" :to="{ x: 276, y: 196 }" side="below" :thickness="10" :gap="24" />

    <!-- 斜面体：渐变填充 + 棱线高光 -->
    <polygon points="30,196 270,196 270,60" fill="url(#boi-wedge)" stroke="var(--c-neutral-300)" stroke-width="2.2" stroke-linejoin="round" />
    <line x1="40" y1="193" x2="267" y2="66.5" stroke="color-mix(in srgb, var(--c-neutral-100) 42%, transparent)" stroke-width="1.2" stroke-linecap="round" />

    <!-- 斜面上的木块（沿斜面倾斜，底边贴合坡面） -->
    <g transform="translate(148,129.1) rotate(-29.54)">
      <rect x="-28" y="-22" width="56" height="22" rx="4" fill="url(#boi-wood)" stroke="var(--c-accent)" stroke-width="2.4" />
      <line
        x1="-22"
        y1="-17.8"
        x2="12"
        y2="-17.8"
        stroke="color-mix(in srgb, var(--c-accent-light) 68%, transparent)"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <path
        d="M -17 -8 q 8 -2.6 16 0 t 16 0"
        fill="none"
        stroke="color-mix(in srgb, var(--c-accent) 46%, transparent)"
        stroke-width="1.3"
        stroke-linecap="round"
      />
    </g>

    <!-- 静摩擦力沿斜面向上；虚线箭头表示相对运动趋势沿斜面向下 -->
    <CourseArrow :from="{ x: 148, y: 129.1 }" :to="{ x: 195.9, y: 102 }" stroke="var(--c-accent)" stroke-width="3.4" />
    <CourseArrow :from="{ x: 142.6, y: 119.6 }" :to="{ x: 100.8, y: 143.3 }" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-dasharray="8 5" />
    <text x="176" y="88" font-size="17" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan dy="5" font-size="11">静</tspan>
    </text>
    <text x="26" y="168" font-size="14" fill="var(--c-text-dim)" stroke="var(--c-bg-soft)" stroke-width="4" paint-order="stroke" stroke-linejoin="round">
      相对运动趋势
    </text>
  </svg>
</template>
