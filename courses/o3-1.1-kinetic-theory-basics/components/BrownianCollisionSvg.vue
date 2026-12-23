<!-- 第 7 页：液体分子从各方向不停撞击悬浮的小炭粒，某一瞬间某个方向的撞击更强 -->
<template>
  <svg viewBox="0 0 460 260" width="460" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="bc-field" cx="50%" cy="46%" r="62%">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.22" />
        <stop offset="70%" stop-color="var(--c-bg-soft)" stop-opacity="0.55" />
        <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0.6" />
      </radialGradient>
      <radialGradient id="bc-carbon" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="48%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <radialGradient id="bc-mol" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="var(--c-physics-light)" />
        <stop offset="62%" stop-color="var(--c-physics)" />
        <stop offset="100%" stop-color="var(--c-accent-2)" />
      </radialGradient>
      <radialGradient id="bc-mol-dim" cx="34%" cy="28%" r="74%">
        <stop offset="0%" stop-color="var(--c-physics-light)" stop-opacity="0.7" />
        <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.55" />
      </radialGradient>
    </defs>
    <rect x="16" y="14" width="428" height="232" rx="20" fill="url(#bc-field)" stroke="var(--c-border)" stroke-width="1.6" />
    <text x="78" y="40" fill="var(--c-physics-light)" font-size="18" font-family="sans-serif">液体分子</text>
    <line x1="64" y1="38" x2="40" y2="42" stroke="var(--c-physics)" stroke-opacity="0.6" stroke-width="1.2" />
    <!-- 撞击方向虚线环与柔光 -->
    <circle cx="230" cy="128" r="56" fill="none" stroke="var(--c-accent)" stroke-opacity="0.26" stroke-width="1.3" stroke-dasharray="4 6" />
    <circle class="bc-glow" cx="230" cy="128" r="46" fill="var(--c-accent)" opacity="0.1" />
    <!-- 撞击箭头（左侧与下方更粗更长，表现某一瞬间撞击更强） -->
    <CourseArrow :from="{ x: 86, y: 62 }" :to="{ x: 190, y: 108 }" stroke="var(--c-physics)" :stroke-width="3" />
    <CourseArrow :from="{ x: 74, y: 150 }" :to="{ x: 197, y: 136 }" stroke="var(--c-physics)" :stroke-width="3.4" />
    <CourseArrow :from="{ x: 108, y: 204 }" :to="{ x: 206, y: 158 }" stroke="var(--c-physics)" :stroke-width="3" />
    <CourseArrow :from="{ x: 350, y: 58 }" :to="{ x: 268, y: 106 }" stroke="var(--c-physics)" :stroke-width="1.8" />
    <CourseArrow :from="{ x: 368, y: 148 }" :to="{ x: 264, y: 136 }" stroke="var(--c-physics)" :stroke-width="2" />
    <CourseArrow :from="{ x: 320, y: 206 }" :to="{ x: 252, y: 158 }" stroke="var(--c-physics)" :stroke-width="1.8" />
    <!-- 液体分子（带高光的青蓝小球） -->
    <g>
      <circle cx="86" cy="62" r="7" fill="url(#bc-mol)" />
      <circle cx="74" cy="150" r="7" fill="url(#bc-mol)" />
      <circle cx="108" cy="204" r="6.6" fill="url(#bc-mol)" />
      <circle cx="350" cy="58" r="6" fill="url(#bc-mol)" />
      <circle cx="368" cy="148" r="7" fill="url(#bc-mol)" />
      <circle cx="320" cy="206" r="6" fill="url(#bc-mol)" />
      <circle cx="152" cy="36" r="2.6" fill="var(--c-physics)" opacity="0.45" />
      <circle cx="416" cy="98" r="2.8" fill="var(--c-physics)" opacity="0.4" />
      <circle cx="430" cy="196" r="2.4" fill="var(--c-physics)" opacity="0.35" />
      <circle cx="46" cy="100" r="2.4" fill="var(--c-physics)" opacity="0.35" />
      <circle cx="152" cy="224" r="2.6" fill="var(--c-physics)" opacity="0.4" />
    </g>
    <!-- 小炭粒 -->
    <circle class="bc-carbon" cx="230" cy="128" r="34" fill="url(#bc-carbon)" stroke="var(--c-neutral-200)" stroke-opacity="0.5" stroke-width="1.4" />
    <ellipse cx="218" cy="114" rx="13" ry="8" fill="var(--c-neutral-50)" opacity="0.28" transform="rotate(-24 218 114)" />
    <text x="230" y="134" fill="var(--c-neutral-900)" font-size="15" font-weight="700" font-family="sans-serif" text-anchor="middle">小炭粒</text>
    <!-- 撞击瞬间的接触高光 -->
    <g fill="var(--c-neutral-50)">
      <circle class="bc-spark" cx="202" cy="116" r="2.4" opacity="0.75" />
      <circle class="bc-spark bc-spark-2" cx="202" cy="142" r="2.4" opacity="0.65" />
      <circle class="bc-spark bc-spark-3" cx="216" cy="157" r="2.2" opacity="0.6" />
    </g>
    <text x="230" y="236" fill="var(--c-text-dim)" font-size="16" font-family="sans-serif" text-anchor="middle">某一瞬间，某个方向的撞击更强</text>
  </svg>
</template>

<style scoped>
.bc-glow {
  animation: bc-glow 3s ease-in-out infinite alternate;
}

.bc-spark {
  animation: bc-spark 1.6s ease-in-out infinite;
}

.bc-spark-2 {
  animation-delay: 0.35s;
}

.bc-spark-3 {
  animation-delay: 0.7s;
}

@keyframes bc-glow {
  from {
    opacity: 0.06;
  }

  to {
    opacity: 0.18;
  }
}

@keyframes bc-spark {
  0%,
  100% {
    opacity: 0.25;
  }

  50% {
    opacity: 0.9;
  }
}
</style>
