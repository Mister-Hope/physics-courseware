<template>
  <!-- 第 1 页封面右下角装饰：淡色曲线与虚线基线示意变化趋势，金色合力 F 与蓝色加速度 a 从同一点同向射出（合力与加速度同向） -->
  <svg viewBox="0 0 220 150" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="cd43-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.22" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="cd43-curve" x1="22" y1="60" x2="134" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="0.6" stop-color="var(--c-velocity-light)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.9" />
      </linearGradient>
      <radialGradient id="cd43-dot-gold" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.4" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.45" />
      </radialGradient>
      <radialGradient id="cd43-dot-blue" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.4" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.45" />
      </radialGradient>
    </defs>
    <g opacity="0.85">
      <path d="M 22 80 C 58 80 62 22 100 22 C 118 22 126 34 134 42 L 134 80 Z" fill="url(#cd43-area)" />
      <path d="M 22 80 C 58 80 62 22 100 22 C 118 22 126 34 134 42" fill="none" stroke="url(#cd43-curve)" stroke-width="2.6" stroke-linecap="round" />
      <line x1="22" y1="80" x2="134" y2="80" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.32" />
      <circle cx="100" cy="22" r="7.5" fill="var(--c-accent)" opacity="0.16" />
      <circle cx="134" cy="42" r="7.5" fill="var(--c-velocity)" opacity="0.16" />
      <circle cx="100" cy="22" r="4" fill="url(#cd43-dot-gold)" />
      <circle cx="134" cy="42" r="4" fill="url(#cd43-dot-blue)" />
    </g>
    <CourseArrow
      :from="{ x: 92, y: 92 }"
      :to="{ x: 206, y: 142 }"
      stroke="var(--c-accent)"
      stroke-width="3"
      opacity="0.9"
      label="F"
      :label-dx="-8"
      :label-dy="18"
    />
    <CourseArrow
      :from="{ x: 92, y: 92 }"
      :to="{ x: 167, y: 125 }"
      stroke="var(--c-velocity)"
      stroke-width="2.6"
      opacity="0.85"
      label="a"
      :label-dx="14"
      :label-dy="-18"
    />
    <circle cx="92" cy="92" r="7" fill="var(--c-accent)" opacity="0.12" />
    <circle cx="92" cy="92" r="3.4" fill="var(--c-accent)" stroke="var(--c-neutral-50)" stroke-width="1" />
  </svg>
</template>
