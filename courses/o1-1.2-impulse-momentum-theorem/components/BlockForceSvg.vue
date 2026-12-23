<!-- 第 3 页：光滑水平面上的物块受恒力 F，初速度 v；用于从牛顿第二定律推导动量定理。 -->
<template>
  <svg
    viewBox="0 0 480 250"
    width="480"
    height="250"
    class="o12-block-svg"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="光滑水平面上的物块受恒力作用，速度向右"
  >
    <defs>
      <linearGradient id="o12-block-face" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#3b4a63" />
        <stop offset="0.55" stop-color="#27364b" />
        <stop offset="1" stop-color="#16202f" />
      </linearGradient>
    </defs>
    <SurfaceHatch :from="{ x: 28, y: 190 }" :to="{ x: 456, y: 190 }" side="below" />
    <ellipse cx="192" cy="190" rx="52" ry="5" fill="#000" opacity="0.35" />
    <rect x="146" y="112" width="92" height="72" rx="5" fill="url(#o12-block-face)" stroke="var(--c-border-glow)" stroke-width="2.2" />
    <rect x="150" y="116" width="84" height="3.5" rx="1.75" fill="#fff" opacity="0.14" />
    <text x="192" y="174" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="28" text-anchor="middle">m</text>
    <CourseArrow :from="{ x: 192, y: 148 }" :to="{ x: 398, y: 148 }" stroke="var(--c-force)" :stroke-width="3.4" />
    <text x="300" y="132" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">F</text>
    <CourseArrow :from="{ x: 140, y: 76 }" :to="{ x: 340, y: 76 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="240" y="57" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">v</text>
  </svg>
</template>
