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
    <SurfaceHatch :from="{ x: 20, y: 190 }" :to="{ x: 460, y: 190 }" side="below" />
    <circle cx="59" cy="176" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="160" cy="176" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="284" cy="176" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent-2)" stroke-width="2" />
    <circle cx="385" cy="176" r="14" fill="var(--c-neutral-900)" stroke="var(--c-accent-2)" stroke-width="2" />
    <rect x="20" y="100" width="180" height="68" rx="10" fill="var(--c-accent-soft)" stroke="var(--c-accent)" stroke-width="2.5" />
    <rect x="245" y="100" width="180" height="68" rx="10" fill="var(--c-accent-2-soft)" stroke="var(--c-accent-2)" stroke-width="2.5" />
    <text x="110" y="145" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="31" text-anchor="middle">
      m<tspan dy="6" font-size="22">1</tspan>
    </text>
    <text x="335" y="145" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="31" text-anchor="middle">
      m<tspan dy="6" font-size="22">2</tspan>
    </text>
    <CourseArrow :from="{ x: 78, y: 58 }" :to="{ x: 202, y: 58 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="140" y="43" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="29" text-anchor="middle">
      v<tspan dy="6" font-size="21">1</tspan>
    </text>
    <text x="335" y="58" fill="var(--c-text-dim)" font-family="sans-serif" font-size="25" text-anchor="middle">静止</text>
  </svg>
</template>
