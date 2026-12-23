<template>
  <!-- 第 24 页：一端嵌在墙里的多力杆——弹力可以不沿杆。（取自 3.1 轻杆模型那一页） -->
  <svg class="figure" viewBox="0 0 300 190" style="max-width: 14rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wfr-wall" x1="0" y1="26" x2="0" y2="166" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="var(--c-neutral-300)" stop-opacity="0.32" />
        <stop offset="1" stop-color="var(--c-neutral-500)" stop-opacity="0.62" />
      </linearGradient>
      <linearGradient id="wfr-rod" x1="26" y1="110" x2="214" y2="110" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.4" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-accent) 50%, #7c3f00)" />
      </linearGradient>
    </defs>
    <rect
      x="10"
      y="26"
      width="34"
      height="140"
      fill="url(#wfr-wall)"
      stroke="var(--c-neutral-300)"
      stroke-width="2.2"
    />
    <g stroke="var(--c-neutral-500)" stroke-width="1.6">
      <line x1="10" y1="44" x2="0" y2="56" />
      <line x1="10" y1="80" x2="0" y2="92" />
      <line x1="10" y1="116" x2="0" y2="128" />
      <line x1="10" y1="152" x2="0" y2="164" />
    </g>
    <line x1="26" y1="110" x2="214" y2="110" stroke="url(#wfr-rod)" stroke-width="7.4" stroke-linecap="round" />
    <line x1="30" y1="107.8" x2="210" y2="107.8" stroke="var(--c-neutral-50)" stroke-width="1.3" stroke-linecap="round" opacity="0.38" />
    <circle cx="26" cy="110" r="5" fill="var(--c-neutral-50)" opacity="0.5" />
    <CourseArrow :from="{ x: 214, y: 110 }" :to="{ x: 268, y: 40 }" stroke="var(--c-accent)" :stroke-width="3.4" />
  </svg>
</template>
