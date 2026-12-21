<template>
  <!-- 第 11 页：从上方看真实摆的轨迹——两个垂直方向的小振动合成椭圆 -->
  <svg viewBox="0 0 420 300" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="从上方看的椭圆轨迹">
    <CourseArrow :from="{ x: 60, y: 150 }" :to="{ x: 362, y: 150 }" stroke="var(--c-line)" :stroke-width="1.8" :head-size="10" />
    <CourseArrow :from="{ x: 210, y: 262 }" :to="{ x: 210, y: 36 }" stroke="var(--c-line)" :stroke-width="1.8" :head-size="10" />
    <text x="366" y="156" font-size="19" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">x</text>
    <text x="220" y="44" font-size="19" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">y</text>
    <text x="190" y="176" font-size="18" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">O</text>
    <ellipse cx="210" cy="150" rx="130" ry="42" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-dasharray="7 6" />
    <line x1="275" y1="186.4" x2="275" y2="150" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="4 5" stroke-opacity=".7" />
    <line x1="275" y1="186.4" x2="210" y2="186.4" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="4 5" stroke-opacity=".7" />
    <circle cx="275" cy="186.4" r="13" fill="var(--c-accent)" fill-opacity=".3" stroke="var(--c-accent)" stroke-width="2.4" />
    <text x="66" y="44" font-size="16" fill="var(--c-text-dim)">俯视</text>
  </svg>
</template>
