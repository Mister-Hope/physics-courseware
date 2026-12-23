<!-- 第 4 页：动量的定义。球向右运动，v 箭头常显，p 箭头点击后出现；两箭头等长，暗示 p = mv 方向相同。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 270" width="400" height="270" class="course-fig" role="img" aria-label="向右运动的钢球，速度 v 与动量 p 的箭头同向">
    <defs>
      <radialGradient id="mv-steel" cx="34%" cy="28%" r="78%">
        <stop offset="0" stop-color="#eef4ff" />
        <stop offset="0.38" stop-color="#aebdd2" />
        <stop offset="1" stop-color="#56657b" />
      </radialGradient>
      <linearGradient id="mv-rail" x1="0" x2="1">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0" />
        <stop offset="0.3" stop-color="var(--c-velocity)" stop-opacity="0.45" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.1" />
      </linearGradient>
    </defs>
    <ellipse cx="104" cy="176" rx="32" ry="8" fill="var(--c-velocity)" opacity="0.14" />
    <line x1="24" y1="206" x2="376" y2="206" stroke="url(#mv-rail)" stroke-width="1.5" stroke-dasharray="3 7" />
    <circle cx="104" cy="135" r="38" fill="#94a3b8" opacity="0.12" />
    <circle cx="104" cy="135" r="36" fill="url(#mv-steel)" stroke="var(--c-text-dim)" stroke-width="1.6" opacity="0.96" />
    <ellipse cx="91" cy="119" rx="15" ry="8" fill="#fff" opacity="0.38" transform="rotate(-32 91 119)" />

    <CourseArrow :from="{ x: 156, y: 108 }" :to="{ x: 362, y: 108 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="259" y="92" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="28">v</text>

    <g v-show="showP">
      <CourseArrow :from="{ x: 156, y: 164 }" :to="{ x: 362, y: 164 }" stroke="var(--c-accent)" :stroke-width="3.4" />
      <text x="259" y="212" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="28">p</text>
    </g>
  </svg>
</template>
