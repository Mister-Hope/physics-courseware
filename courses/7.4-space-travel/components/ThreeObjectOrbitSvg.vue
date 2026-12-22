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
    <circle :cx="O.x" :cy="O.y" :r="R_SYNC" fill="none" stroke="var(--c-neutral-500)" stroke-width="1.8" stroke-dasharray="6 7" />
    <circle :cx="O.x" :cy="O.y" :r="R_NEAR" fill="none" stroke="var(--c-velocity)" stroke-width="2.2" />
    <CelestialEarth :x="O.x" :y="O.y" :r="36" :show-label="false" />
    <circle :cx="NEAR.x" :cy="NEAR.y" r="5" fill="var(--c-velocity)" />
    <text :x="NEAR.x + 10" :y="NEAR.y - 8" font-family="KaTeX_Main" font-size="15" fill="var(--c-velocity)" text-anchor="start">近地卫星</text>
    <circle :cx="SYNC.x" :cy="SYNC.y" r="5" fill="var(--c-neutral-500)" />
    <text :x="SYNC.x - 10" :y="SYNC.y - 12" font-family="KaTeX_Main" font-size="15" fill="var(--c-text-dim)" text-anchor="end">同步卫星</text>
    <circle :cx="SURFACE.x" :cy="SURFACE.y" r="4" fill="var(--c-accent)" />
    <text :x="SURFACE.x + 10" :y="SURFACE.y + 7" font-family="KaTeX_Main" font-size="15" fill="var(--c-accent)" text-anchor="start">赤道物体</text>
  </svg>
</template>
