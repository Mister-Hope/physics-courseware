<script setup lang="ts">
/** 探月与深空探测（7.4）：地球在右侧，两条虚线航迹分别指向左上的月球与左下的火星 ——嫦娥四号实现月球背面软着陆、嫦娥五号带回月球样品，天问一号把祝融号火星车送上火星。 天体不用手画，直接用共享的 CelestialEarth / CelestialMoon / CelestialPlanet。 */
const MOON = { x: 128, y: 84, r: 50 };
const MARS = { x: 250, y: 248, r: 44 };
const EARTH = { x: 392, y: 192, r: 28 };

/** 地球 → 月球、地球 → 火星的虚线航迹（从两个球体的边缘出发） */
const TO_MOON = "M 366 181 C 300 100 240 78 174 103";
const TO_MARS = "M 366 202 C 335 240 320 240 291 232";

const STARS = [
  { x: 30, y: 30, r: 1.6 },
  { x: 74, y: 14, r: 1.2 },
  { x: 214, y: 36, r: 1.4 },
  { x: 330, y: 78, r: 1.3 },
  { x: 434, y: 52, r: 1.5 },
  { x: 40, y: 232, r: 1.3 },
  { x: 140, y: 300, r: 1.4 },
  { x: 430, y: 320, r: 1.2 },
];
</script>

<template>
  <svg viewBox="0 0 460 360" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="从地球出发的探月与探火航迹：月球与火星">
    <defs>
      <linearGradient id="lm-moon-track" gradientUnits="userSpaceOnUse" x1="366" y1="181" x2="174" y2="103">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.35" />
        <stop offset="0.46" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" />
      </linearGradient>
      <linearGradient id="lm-mars-track" gradientUnits="userSpaceOnUse" x1="366" y1="202" x2="291" y2="232">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.35" />
        <stop offset="0.6" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-danger)" />
      </linearGradient>
      <radialGradient id="lm-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.23" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="lm-halo-mars" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-danger)" stop-opacity="0.23" />
        <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0" />
      </radialGradient>
      <filter id="lm-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <g fill="var(--c-text-dim)">
      <circle v-for="star in STARS" :key="`${star.x}-${star.y}`" :cx="star.x" :cy="star.y" :r="star.r" opacity="0.55" />
    </g>
    <circle cx="85" cy="88" r="2.2" fill="var(--c-accent-light)" opacity="0.9" />
    <path d="M 82 97 L 82 105 M 78 101 L 86 101" stroke="var(--c-accent)" stroke-width="0.9" opacity="0.65" />
    <circle cx="400" cy="62" r="1.9" fill="var(--c-text)" opacity="0.8" />
    <path d="M 397.5 69 L 397.5 75 M 394.5 72 L 400.5 72" stroke="var(--c-text-dim)" stroke-width="0.8" opacity="0.65" />
    <circle :cx="MOON.x" :cy="MOON.y" :r="MOON.r + 20" fill="url(#lm-halo)" />
    <circle :cx="MARS.x" :cy="MARS.y" :r="MARS.r + 22" fill="url(#lm-halo-mars)" />
    <path :d="TO_MOON" fill="none" stroke="var(--c-accent)" stroke-width="4.5" opacity="0.22" stroke-dasharray="7 6" filter="url(#lm-glow)" />
    <path :d="TO_MOON" fill="none" stroke="url(#lm-moon-track)" stroke-width="2" stroke-dasharray="7 6" />
    <path :d="TO_MARS" fill="none" stroke="var(--c-accent)" stroke-width="4.5" opacity="0.22" stroke-dasharray="7 6" filter="url(#lm-glow)" />
    <path :d="TO_MARS" fill="none" stroke="url(#lm-mars-track)" stroke-width="2" stroke-dasharray="7 6" />
    <circle cx="341" cy="114" r="3.2" fill="var(--c-accent-light)" opacity="0.9" />
    <circle cx="341" cy="114" r="6" fill="none" stroke="var(--c-accent)" stroke-width="1" opacity="0.4" />
    <circle cx="333" cy="231" r="3.2" fill="var(--c-accent-light)" opacity="0.9" />
    <circle cx="333" cy="231" r="6" fill="none" stroke="var(--c-accent)" stroke-width="1" opacity="0.4" />
    <CelestialMoon :x="MOON.x" :y="MOON.y" :r="MOON.r" label="月球" :label-size="19" />
    <text :x="MOON.x" :y="MOON.y + MOON.r + 64" text-anchor="middle" font-size="18" font-family="KaTeX_Main" fill="var(--c-accent)" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">嫦娥四号 · 嫦娥五号</text>
    <CelestialPlanet :x="MARS.x" :y="MARS.y" :r="MARS.r" variant="red" label="火星" :label-size="19" />
    <text :x="MARS.x" :y="MARS.y + MARS.r + 54" text-anchor="middle" font-size="18" font-family="KaTeX_Main" fill="var(--c-danger)" stroke="var(--c-bg)" stroke-width="3" paint-order="stroke">天问一号 · 祝融号</text>
    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="EARTH.r" label="地球" :label-size="17" />
  </svg>
</template>
