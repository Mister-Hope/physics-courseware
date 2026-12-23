<template>
  <!-- 第 1 页：封面装饰——两个分力与合力构成的平行四边形 -->
  <svg viewBox="0 0 220 160" width="320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cd-par" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.26" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.03" />
      </linearGradient>
      <radialGradient id="cd-tip" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-physics)" stop-opacity="0.75" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <polygon points="28,134 122,134 152,60 58,60" fill="url(#cd-par)" stroke="none" />
    <line x1="122" y1="134" x2="152" y2="60" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7" />
    <line x1="58" y1="60" x2="152" y2="60" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7" />
    <CourseArrow :from="{ x: 28, y: 134 }" :to="{ x: 122, y: 134 }" stroke="var(--c-accent)" stroke-width="2.8" />
    <CourseArrow :from="{ x: 28, y: 134 }" :to="{ x: 58, y: 60 }" stroke="var(--c-velocity)" stroke-width="2.8" />
    <CourseArrow :from="{ x: 28, y: 134 }" :to="{ x: 152, y: 60 }" stroke="var(--c-physics)" stroke-width="3.2" />
    <circle cx="152" cy="60" r="12" fill="url(#cd-tip)" />
    <circle cx="28" cy="134" r="3" fill="currentColor" opacity="0.75" />
  </svg>
</template>
