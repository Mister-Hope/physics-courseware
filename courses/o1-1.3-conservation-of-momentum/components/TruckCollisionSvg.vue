<!-- 第 9 页：两辆货车碰撞后连接在一起的题目图。只画题干给出的初态。 -->
<template>
  <svg
    viewBox="0 0 480 230"
    width="360"
    height="173"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="质量 m1 的货车以 v1 向右运动，前方质量 m2 的货车静止"
  >
    <defs>
      <linearGradient id="tc-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.45" stop-color="#e9a83b" />
        <stop offset="1" stop-color="#9a5a1c" />
      </linearGradient>
      <linearGradient id="tc-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bfdbfe" />
        <stop offset="0.45" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1e40af" />
      </linearGradient>
      <radialGradient id="tc-wheel" cx="35%" cy="30%" r="72%">
        <stop offset="0" stop-color="#cbd5e1" />
        <stop offset="0.45" stop-color="#475569" />
        <stop offset="1" stop-color="#111827" />
      </radialGradient>
    </defs>
    <SurfaceHatch :from="{ x: 20, y: 190 }" :to="{ x: 460, y: 190 }" side="below" />
    <circle cx="59" cy="176" r="15" fill="url(#tc-wheel)" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="160" cy="176" r="15" fill="url(#tc-wheel)" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="284" cy="176" r="15" fill="url(#tc-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
    <circle cx="385" cy="176" r="15" fill="url(#tc-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
    <rect x="20" y="100" width="180" height="68" rx="12" fill="url(#tc-gold)" stroke="var(--c-accent)" stroke-width="2.2" />
    <rect x="245" y="100" width="180" height="68" rx="12" fill="url(#tc-blue)" stroke="var(--c-accent-2)" stroke-width="2.2" />
    <rect x="31" y="108" width="158" height="8" rx="4" fill="#fff" opacity="0.32" />
    <rect x="256" y="108" width="158" height="8" rx="4" fill="#fff" opacity="0.38" />
    <rect x="45" y="118" width="130" height="4" rx="2" fill="#fff" opacity="0.18" />
    <rect x="270" y="118" width="130" height="4" rx="2" fill="#fff" opacity="0.22" />
    <text x="110" y="145" fill="#3b2208" font-family="KaTeX_Math" font-style="italic" font-size="31" text-anchor="middle">
      m<tspan dy="6" font-size="22">1</tspan>
    </text>
    <text x="335" y="145" fill="#10204a" font-family="KaTeX_Math" font-style="italic" font-size="31" text-anchor="middle">
      m<tspan dy="6" font-size="22">2</tspan>
    </text>
    <CourseArrow :from="{ x: 78, y: 58 }" :to="{ x: 202, y: 58 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="140" y="43" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="29" text-anchor="middle">
      v<tspan dy="6" font-size="21">1</tspan>
    </text>
    <text x="335" y="58" fill="var(--c-text-dim)" font-family="sans-serif" font-size="25" text-anchor="middle">静止</text>
  </svg>
</template>
