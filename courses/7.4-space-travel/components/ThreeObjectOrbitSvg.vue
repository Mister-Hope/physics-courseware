<script setup lang="ts">
// 第 16 页：近地卫星、地球同步卫星与赤道上的物体（同一剖面示意，不按比例）。
const O = { x: 220, y: 162 };
const R_NEAR = 58;
const R_SYNC = 143;
const NEAR = { x: O.x, y: O.y - R_NEAR };
const SYNC = { x: O.x + R_SYNC, y: O.y };
const SURFACE = { x: O.x, y: O.y + 36 };
</script>

<template>
  <svg viewBox="0 0 460 320" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="近地卫星、同步卫星与赤道上的物体绕地心运动的示意图">
    <defs>
      <radialGradient id="too-aura" cx="0.48" cy="0.5" r="0.52">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.17" />
        <stop offset="0.56" stop-color="var(--c-velocity)" stop-opacity="0.04" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="too-gold" cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.3" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.74" />
      </radialGradient>
      <radialGradient id="too-blue" cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.3" stop-color="var(--c-accent-2)" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.72" />
      </radialGradient>
      <filter id="too-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <circle :cx="O.x" :cy="O.y" :r="R_SYNC + 18" fill="url(#too-aura)" />
    <circle :cx="O.x" :cy="O.y" :r="R_SYNC" fill="none" stroke="var(--c-accent-2)" stroke-width="5" opacity="0.24" filter="url(#too-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R_SYNC" fill="none" stroke="var(--c-accent-2)" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round" opacity="0.72" />
    <circle :cx="O.x" :cy="O.y" :r="R_NEAR" fill="none" stroke="var(--c-velocity)" stroke-width="5" opacity="0.32" filter="url(#too-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R_NEAR" fill="none" stroke="var(--c-velocity)" stroke-width="2.2" />
    <CelestialEarth :x="O.x" :y="O.y" :r="36" :show-label="false" />
    <line :x1="O.x" :y1="O.y" :x2="NEAR.x" :y2="NEAR.y" stroke="var(--c-velocity)" stroke-width="1" stroke-dasharray="2 4" opacity="0.45" />
    <line :x1="O.x" :y1="O.y" :x2="SYNC.x" :y2="SYNC.y" stroke="var(--c-accent-2)" stroke-width="1" stroke-dasharray="2 4" opacity="0.38" />
    <g :transform="`translate(${NEAR.x} ${NEAR.y})`">
      <circle r="15" fill="var(--c-velocity)" opacity="0.45" filter="url(#too-glow)" />
      <circle r="8" fill="none" stroke="var(--c-velocity)" stroke-width="1" stroke-dasharray="2 2" opacity="0.66" />
      <rect x="-17" y="-3.2" width="10" height="6.4" rx="1.4" fill="var(--c-accent-2)" stroke="var(--c-accent-light)" stroke-width="0.7" />
      <rect x="7" y="-3.2" width="10" height="6.4" rx="1.4" fill="var(--c-accent-2)" stroke="var(--c-accent-light)" stroke-width="0.7" />
      <rect x="-6" y="-5" width="12" height="10" rx="2.4" fill="url(#too-gold)" stroke="var(--c-accent)" stroke-width="1" />
      <circle r="1.7" fill="var(--c-text)" opacity="0.86" />
    </g>
    <text :x="NEAR.x + 12" :y="NEAR.y - 7" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="var(--c-velocity)" text-anchor="start" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">近地卫星</text>
    <g :transform="`translate(${SYNC.x} ${SYNC.y})`">
      <circle r="15" fill="var(--c-accent-2)" opacity="0.4" filter="url(#too-glow)" />
      <circle r="8" fill="none" stroke="var(--c-accent-2)" stroke-width="1" stroke-dasharray="2 2" opacity="0.6" />
      <rect x="-19" y="-3" width="11" height="6" rx="1.4" fill="var(--c-accent-2)" stroke="var(--c-accent-light)" stroke-width="0.7" />
      <rect x="8" y="-3" width="11" height="6" rx="1.4" fill="var(--c-accent-2)" stroke="var(--c-accent-light)" stroke-width="0.7" />
      <rect x="-6.5" y="-5.5" width="13" height="11" rx="2.6" fill="url(#too-gold)" stroke="var(--c-accent)" stroke-width="1" />
      <circle r="1.8" fill="var(--c-text)" opacity="0.86" />
    </g>
    <text :x="SYNC.x - 12" :y="SYNC.y - 12" font-family="KaTeX_Main" font-size="15" fill="var(--c-text-dim)" text-anchor="end" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">同步卫星</text>
    <circle :cx="SURFACE.x" :cy="SURFACE.y" r="12" fill="var(--c-accent)" opacity="0.42" filter="url(#too-glow)" />
    <rect :x="SURFACE.x - 5.5" :y="SURFACE.y - 7" width="11" height="14" rx="2.5" fill="url(#too-gold)" stroke="var(--c-accent-light)" stroke-width="1" />
    <text :x="SURFACE.x + 13" :y="SURFACE.y + 7" font-family="KaTeX_Main" font-size="15" fill="var(--c-accent)" text-anchor="start" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">赤道物体</text>
  </svg>
</template>
