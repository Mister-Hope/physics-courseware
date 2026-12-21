<!-- 第 7 页：静止的两车夹着压缩弹簧；烧断细线后两车反向弹开。左右两幅为同一时刻的对照。 -->
<template>
  <svg viewBox="0 0 920 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烧断细线前两车夹着压缩弹簧，烧断细线后两车向相反方向运动">
    <text x="20" y="32" fill="var(--c-text-dim)" font-family="sans-serif" font-size="26">烧断细线前</text>
    <SurfaceHatch :from="{ x: 10, y: 190 }" :to="{ x: 365, y: 190 }" side="below" />
    <rect x="20" y="114" width="130" height="74" rx="14" fill="var(--c-accent-2-soft)" stroke="var(--c-accent-2)" stroke-width="2.4" />
    <rect x="230" y="114" width="130" height="74" rx="14" fill="var(--c-accent-soft)" stroke="var(--c-accent)" stroke-width="2.4" />
    <path
      d="M 150 151 L 160 136 L 170 168 L 180 136 L 190 168 L 200 136 L 210 168 L 220 136 L 230 151"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="3"
      stroke-linejoin="round"
    />
    <text x="85" y="167" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">B</text>
    <text x="295" y="167" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">A</text>

    <text x="374" y="153" fill="var(--c-text-dim)" font-family="sans-serif" font-size="26">烧断细线</text>

    <text x="500" y="32" fill="var(--c-text-dim)" font-family="sans-serif" font-size="26">烧断细线后</text>
    <SurfaceHatch :from="{ x: 400, y: 190 }" :to="{ x: 910, y: 190 }" side="below" />
    <rect x="500" y="114" width="130" height="74" rx="14" fill="var(--c-accent-2-soft)" stroke="var(--c-accent-2)" stroke-width="2.4" />
    <rect x="720" y="114" width="130" height="74" rx="14" fill="var(--c-accent-soft)" stroke="var(--c-accent)" stroke-width="2.4" />
    <text x="565" y="167" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">B</text>
    <text x="785" y="167" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">A</text>

    <CourseArrow :from="{ x: 490, y: 66 }" :to="{ x: 398, y: 66 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="444" y="46" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      v<tspan dy="6" font-size="23">B</tspan>
    </text>
    <CourseArrow :from="{ x: 860, y: 66 }" :to="{ x: 914, y: 66 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="884" y="46" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      v<tspan dy="6" font-size="23">A</tspan>
    </text>
  </svg>
</template>
