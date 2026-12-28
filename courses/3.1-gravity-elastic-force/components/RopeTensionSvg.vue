<template>
  <!-- 第 26 页「绳上的弹力：张力」：左图绳被拉紧、两端物体都被绳往中间拉；右图两端靠得更近、绳松弛、张力为 0
       （重绘：金属端块带高光与挂环，金色麻绳带编织纹，松弛绳轻缓摆动） -->
  <svg class="fig" viewBox="0 44 640 146" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rt-block" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-200) 44%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-700) 74%, transparent)" />
      </linearGradient>
      <linearGradient id="rt-block-dim" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-300) 32%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-700) 58%, transparent)" />
      </linearGradient>
      <linearGradient id="rt-cord" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-accent)" />
        <stop offset="50%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
    </defs>

    <!-- ==================== 左图：绳被拉紧 ==================== -->
    <g>
      <rect x="40" y="70" width="34" height="60" rx="9" fill="url(#rt-block)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <line x1="46" y1="77" x2="66" y2="77" stroke="color-mix(in srgb, var(--c-neutral-50) 50%, transparent)" stroke-width="2" stroke-linecap="round" />
      <rect x="266" y="70" width="34" height="60" rx="9" fill="url(#rt-block)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <line x1="272" y1="77" x2="292" y2="77" stroke="color-mix(in srgb, var(--c-neutral-50) 50%, transparent)" stroke-width="2" stroke-linecap="round" />

      <!-- 两端挂环 -->
      <circle cx="74" cy="100" r="5" fill="var(--c-bg-soft)" stroke="var(--c-accent)" stroke-width="2.2" />
      <circle cx="266" cy="100" r="5" fill="var(--c-bg-soft)" stroke="var(--c-accent)" stroke-width="2.2" />

      <!-- 绷紧的金色麻绳 -->
      <line x1="78" y1="100" x2="262" y2="100" stroke="url(#rt-cord)" stroke-width="3.2" stroke-linecap="round" />
      <line
        x1="82"
        y1="100"
        x2="258"
        y2="100"
        stroke="color-mix(in srgb, var(--c-neutral-50) 48%, transparent)"
        stroke-width="1"
        stroke-dasharray="3 5"
        opacity="0.8"
      />

      <!-- 两端物体受到绳的拉力：沿绳指向绳内 -->
      <CourseArrow :from="{ x: 74, y: 100 }" :to="{ x: 118, y: 100 }" stroke="var(--c-accent)" stroke-width="3.4" />
      <CourseArrow :from="{ x: 266, y: 100 }" :to="{ x: 222, y: 100 }" stroke="var(--c-accent)" stroke-width="3.4" />
      <text x="132" y="86" text-anchor="middle" font-size="18" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="12" dy="4">T</tspan>
      </text>
      <text x="244" y="86" text-anchor="middle" font-size="18" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="12" dy="4">T</tspan>
      </text>
      <text x="170" y="170" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">被拉紧：两端都被往中间拉</text>
    </g>

    <!-- ==================== 右图：两端靠得更近、绳松弛 ==================== -->
    <g>
      <rect x="380" y="70" width="34" height="60" rx="9" fill="url(#rt-block-dim)" stroke="var(--c-neutral-500)" stroke-width="2.4" />
      <line x1="386" y1="77" x2="406" y2="77" stroke="color-mix(in srgb, var(--c-neutral-50) 34%, transparent)" stroke-width="2" stroke-linecap="round" />
      <rect x="546" y="70" width="34" height="60" rx="9" fill="url(#rt-block-dim)" stroke="var(--c-neutral-500)" stroke-width="2.4" />
      <line x1="552" y1="77" x2="572" y2="77" stroke="color-mix(in srgb, var(--c-neutral-50) 34%, transparent)" stroke-width="2" stroke-linecap="round" />
      <circle cx="414" cy="100" r="4.5" fill="var(--c-bg-soft)" stroke="var(--c-neutral-500)" stroke-width="2" />
      <circle cx="546" cy="100" r="4.5" fill="var(--c-bg-soft)" stroke="var(--c-neutral-500)" stroke-width="2" />

      <!-- 松弛下垂的绳：轻缓摆动（微动效） -->
      <g class="rt-sway">
        <path d="M 418 100 Q 480 168 542 100" fill="none" stroke="var(--c-neutral-500)" stroke-width="3.2" stroke-linecap="round" />
        <path
          d="M 422 101 Q 480 165 538 101"
          fill="none"
          stroke="color-mix(in srgb, var(--c-neutral-300) 55%, transparent)"
          stroke-width="1"
          stroke-dasharray="3 5"
          stroke-linecap="round"
        />
        <circle cx="480" cy="134" r="3.8" fill="var(--c-neutral-500)" />
      </g>
      <text x="480" y="170" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">两端靠得更近：绳松弛，张力为 0</text>
    </g>
  </svg>
</template>

<style scoped>
/* 松弛绳段的轻缓摆荡：只表达“松了、没有张力”的定性状态 */
.rt-sway {
  transform-origin: 480px 100px;
  animation: rt-sway 4.2s ease-in-out infinite;
}

@keyframes rt-sway {
  0%,
  100% {
    transform: rotate(-1.1deg);
  }

  50% {
    transform: rotate(1.1deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rt-sway {
    animation: none;
  }
}
</style>
