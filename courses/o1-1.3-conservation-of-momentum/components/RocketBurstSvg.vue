<!-- 第 10 页：火箭炸裂前后动量变化的题目图。只画题干给出的情景。 -->
<template>
  <svg
    viewBox="0 0 520 340"
    width="360"
    height="235"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="火箭炸裂前以速度 v 运动，炸裂后 m1 反向飞开，另一部分沿原方向运动"
  >
    <text x="20" y="44" fill="var(--c-text-dim)" font-family="sans-serif" font-size="30">炸裂前</text>
    <rect x="136" y="64" width="176" height="62" rx="31" fill="var(--c-accent-soft)" stroke="var(--c-accent)" stroke-width="2.5" />
    <text x="224" y="108" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="35" text-anchor="middle">m</text>
    <CourseArrow :from="{ x: 332, y: 95 }" :to="{ x: 490, y: 95 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
    <text x="412" y="80" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">v</text>

    <line x1="20" y1="150" x2="500" y2="150" stroke="var(--c-line)" stroke-width="2" stroke-dasharray="8 7" />

    <text x="20" y="188" fill="var(--c-text-dim)" font-family="sans-serif" font-size="30">炸裂后</text>
    <rect x="25" y="205" width="156" height="62" rx="12" fill="var(--c-accent-2-soft)" stroke="var(--c-accent-2)" stroke-width="2.5" />
    <rect x="210" y="205" width="290" height="62" rx="12" fill="var(--c-accent-soft)" stroke="var(--c-accent)" stroke-width="2.5" />
    <text x="103" y="247" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      m<tspan dy="6" font-size="22">1</tspan>
    </text>
    <text x="355" y="247" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      m − m<tspan dy="6" font-size="22">1</tspan>
    </text>

    <CourseArrow :from="{ x: 125, y: 310 }" :to="{ x: 16, y: 310 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
    <text x="70" y="299" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">
      v<tspan dy="6" font-size="22">1</tspan>
    </text>
    <CourseArrow :from="{ x: 355, y: 310 }" :to="{ x: 514, y: 310 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
    <text x="435" y="299" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">
      v<tspan dy="6" font-size="22">2</tspan>
    </text>
  </svg>
</template>
