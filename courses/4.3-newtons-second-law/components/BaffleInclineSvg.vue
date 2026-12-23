<template>
  <!-- 第 25 页：挡板突变 —— 光滑斜面上的小球被竖直挡板挡住，挡板用虚线表示即将撤去（红色箭头标撤去方向） -->
  <svg viewBox="0 0 380 270" width="100%" style="max-width: 400px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bf-wedge" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.44" />
        <stop offset="0.55" stop-color="var(--c-velocity)" stop-opacity="0.17" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.22" />
      </linearGradient>
      <linearGradient id="bf-wall" x1="345" y1="95" x2="345" y2="220" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.5" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-300)" />
      </linearGradient>
      <radialGradient id="bf-ball" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.32" stop-color="var(--c-velocity-light)" />
        <stop offset="0.72" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-velocity) 42%, #020617)" />
      </radialGradient>
      <radialGradient id="bf-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.48" stop-color="var(--c-velocity)" stop-opacity="0.36" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path d="M 60 220 L 345 220 L 345 95 Z" fill="url(#bf-wedge)" stroke="color-mix(in srgb, var(--c-velocity) 50%, transparent)" stroke-width="1.4" />
    <SurfaceHatch :from="{ x: 60, y: 220 }" :to="{ x: 345, y: 220 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <SurfaceHatch :from="{ x: 60, y: 220 }" :to="{ x: 345, y: 95 }" side="below" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <line x1="345" y1="95" x2="345" y2="220" stroke="url(#bf-wall)" stroke-width="2.6" stroke-linecap="round" />
    <path d="M 115 220 A 55 55 0 0 0 110.4 197.9" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <text
      x="96"
      y="213"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15"
      fill="var(--c-text-dim)"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      θ
    </text>
    <circle cx="205" cy="128" r="41" fill="url(#bf-glow)" />
    <circle cx="205" cy="128" r="26" fill="url(#bf-ball)" stroke="var(--c-velocity-light)" stroke-width="2.4" />
    <ellipse cx="196" cy="117" rx="7.4" ry="4.4" fill="var(--c-neutral-50)" opacity="0.4" transform="rotate(-28 196 117)" />
    <text x="205" y="134" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-text)">m</text>
    <line x1="179" y1="120" x2="179" y2="168" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-dasharray="7 5" />
    <CourseArrow :from="{ x: 133, y: 150 }" :to="{ x: 172, y: 150 }" stroke="var(--c-force)" :stroke-width="3" />
    <text x="152" y="138" text-anchor="middle" font-size="13" fill="var(--c-force)">撤去</text>
  </svg>
</template>
