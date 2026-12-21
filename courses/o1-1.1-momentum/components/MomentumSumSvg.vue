<!-- 第 10 页：A 向东、B 向西。v 常显；p_A、p_B 与矢量求和点击后出现；p 箭头按 1:2 长度绘制，合动量与 p_A 等长反向。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
  showSum: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 390" width="400" height="390" class="course-fig" role="img" aria-label="A 向东、B 向西运动，下方为两个反向动量的矢量求和">
    <circle cx="64" cy="64" r="22" fill="#94a3b8" opacity="0.38" />
    <circle cx="64" cy="64" r="22" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <text x="64" y="71" text-anchor="middle" fill="var(--c-text)" font-size="20" font-weight="700">A</text>
    <CourseArrow :from="{ x: 98, y: 58 }" :to="{ x: 180, y: 58 }" stroke="var(--c-velocity)" :stroke-width="3" />
    <text x="139" y="44" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="22">
      v<tspan baseline-shift="sub" font-size="14">A</tspan>
    </text>

    <circle cx="336" cy="64" r="22" fill="#94a3b8" opacity="0.38" />
    <circle cx="336" cy="64" r="22" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <text x="336" y="71" text-anchor="middle" fill="var(--c-text)" font-size="20" font-weight="700">B</text>
    <CourseArrow :from="{ x: 302, y: 58 }" :to="{ x: 220, y: 58 }" stroke="var(--c-velocity)" :stroke-width="3" />
    <text x="261" y="44" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="22">
      v<tspan baseline-shift="sub" font-size="14">B</tspan>
    </text>

    <line x1="8" y1="112" x2="392" y2="112" stroke="var(--c-line)" stroke-width="1.5" opacity="0.5" />

    <g v-show="showP">
      <circle cx="200" cy="190" r="4" fill="var(--c-accent)" />
      <CourseArrow :from="{ x: 200, y: 190 }" :to="{ x: 290, y: 190 }" stroke="var(--c-accent)" :stroke-width="3.4" />
      <text x="245" y="172" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="22">
        p<tspan baseline-shift="sub" font-size="14">A</tspan>
      </text>
      <CourseArrow :from="{ x: 200, y: 190 }" :to="{ x: 20, y: 190 }" stroke="var(--c-accent)" :stroke-width="3.4" />
      <text x="110" y="172" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="22">
        p<tspan baseline-shift="sub" font-size="14">B</tspan>
      </text>
    </g>

    <g v-show="showSum">
      <circle cx="200" cy="322" r="4" fill="var(--c-physics)" />
      <CourseArrow :from="{ x: 200, y: 322 }" :to="{ x: 110, y: 322 }" stroke="var(--c-physics)" :stroke-width="3.6" />
      <text x="155" y="304" text-anchor="middle" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="22">
        p<tspan baseline-shift="sub" font-size="14">A</tspan> + p<tspan baseline-shift="sub" font-size="14">B</tspan>
      </text>
    </g>
  </svg>
</template>
