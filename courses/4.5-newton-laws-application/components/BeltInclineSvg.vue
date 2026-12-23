<template>
  <!-- 4.5 第二课时：倾角 30° 的传送带，带以 v0 沿斜面向上匀速 -->
  <svg viewBox="0 0 420 250" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <line x1="70" y1="210" x2="330" y2="60" stroke="var(--c-accent)" stroke-width="14" stroke-linecap="round" />
    <circle cx="70" cy="210" r="15" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
    <circle cx="330" cy="60" r="15" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
    <line x1="70" y1="210" x2="230" y2="210" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="6 5" />
    <text x="112" y="201" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text-dim)">θ</text>
    <g transform="translate(174 150) rotate(-30)">
      <rect
        x="-30"
        y="-42"
        width="60"
        height="40"
        rx="4"
        fill="color-mix(in srgb, var(--c-surface-solid) 88%, transparent)"
        stroke="var(--c-accent-2)"
        stroke-width="2.2"
      />
    </g>
    <text x="164" y="140" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-neutral-200)">m</text>
    <CourseArrow :from="{ x: 246, y: 108 }" :to="{ x: 316, y: 68 }" stroke="var(--c-accent)" :stroke-width="2.4" />
    <text x="300" y="104" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">
      v<tspan dy="4" font-size="14">0</tspan>
    </text>
  </svg>
</template>
