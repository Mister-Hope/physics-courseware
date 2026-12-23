<template>
  <!-- 第 1 页封面右下角装饰：伽利略理想斜面——小球沿斜面滚下，沿水平面一直向前 -->
  <svg viewBox="0 0 230 170" width="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cd41-ramp" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.24" />
        <stop offset="0.6" stop-color="var(--c-physics)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0.02" />
      </linearGradient>
      <radialGradient id="cd41-gold" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.45" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="#9a6a1c" />
      </radialGradient>
      <radialGradient id="cd41-blue" cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.45" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="cd41-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <polygon points="16,52 72,132 16,132" fill="url(#cd41-ramp)" />
    <line x1="16" y1="52" x2="72" y2="132" stroke="color-mix(in srgb, var(--c-text-dim) 40%, transparent)" stroke-width="2.2" stroke-linecap="round" />
    <line x1="72" y1="132" x2="214" y2="132" stroke="color-mix(in srgb, var(--c-text-dim) 40%, transparent)" stroke-width="2.2" stroke-linecap="round" />
    <line x1="72" y1="132" x2="214" y2="132" stroke="var(--c-velocity)" stroke-width="1" opacity="0.25" stroke-linecap="round" />
    <line x1="16" y1="52" x2="200" y2="52" stroke="color-mix(in srgb, var(--c-accent) 50%, transparent)" stroke-width="1.6" stroke-dasharray="7 6" />
    <circle cx="16" cy="52" r="13" fill="url(#cd41-glow)" opacity="0.7" />
    <circle cx="16" cy="52" r="5" fill="url(#cd41-gold)" stroke="#fde68a" stroke-width="0.8" />
    <circle cx="150" cy="132" r="13" fill="url(#cd41-glow)" opacity="0.35" />
    <circle cx="150" cy="132" r="5" fill="url(#cd41-blue)" stroke="#bfdbfe" stroke-width="0.8" />
    <line x1="150" y1="132" x2="196" y2="132" stroke="color-mix(in srgb, var(--c-velocity) 55%, transparent)" stroke-width="2.4" stroke-dasharray="6 5" />
    <line x1="16" y1="60" x2="58" y2="116" stroke="#fde68a" stroke-width="1" opacity="0.4" />
  </svg>
</template>
