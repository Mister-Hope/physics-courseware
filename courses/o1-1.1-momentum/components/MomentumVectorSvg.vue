<!-- 第 4 页：动量的定义。球向右运动，v 箭头常显，p 箭头点击后出现；两箭头等长，暗示 p = mv 方向相同。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 270" width="400" height="270" class="course-fig" role="img" aria-label="向右运动的钢球，速度 v 与动量 p 的箭头同向">
    <circle cx="104" cy="135" r="36" fill="#94a3b8" opacity="0.42" />
    <circle cx="104" cy="135" r="36" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" opacity="0.8" />

    <CourseArrow :from="{ x: 156, y: 108 }" :to="{ x: 362, y: 108 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="259" y="92" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="28">v</text>

    <g v-show="showP">
      <CourseArrow :from="{ x: 156, y: 164 }" :to="{ x: 362, y: 164 }" stroke="var(--c-accent)" :stroke-width="3.4" />
      <text x="259" y="212" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="28">p</text>
    </g>
  </svg>
</template>
