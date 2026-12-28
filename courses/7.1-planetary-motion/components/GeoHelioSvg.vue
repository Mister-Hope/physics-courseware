<script setup lang="ts">
/** 第 3 页：地心说与日心说并排对比。 左：托勒密的地心说——地球静止在宇宙中心，月球、太阳与其他星体各沿一层圆形轨道绕地球运行； 右：哥白尼的日心说——太阳静止在中心，地球与其他行星沿圆形轨道绕太阳运行。 两派都默认“天体沿圆轨道做匀速圆周运动”，这正是后来被开普勒推翻的前提。 */
/** 左半幅：地心说（中心 = 地球） */
const GEO = { cx: 110, cy: 128 };
const GEO_ORBITS = [46, 70, 92];
const toXY = (cx: number, cy: number, deg: number, r: number): { x: number; y: number } => {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
};
const GEO_MOON = toXY(GEO.cx, GEO.cy, -22, 46);
const GEO_SUN = toXY(GEO.cx, GEO.cy, 136, 70);
const GEO_PLANET = toXY(GEO.cx, GEO.cy, 34, 92);
/** 右半幅：日心说（中心 = 太阳） */
const HELIO = { cx: 330, cy: 128 };
const HELIO_ORBITS = [58, 84];
const HELIO_EARTH = toXY(HELIO.cx, HELIO.cy, -90, 58);
const HELIO_PLANET = toXY(HELIO.cx, HELIO.cy, 42, 84);
const aria = "左图地心说：地球在中心，月球、太阳和其他星体绕地球转；右图日心说：太阳在中心，地球和其他行星绕太阳转。";
</script>

<template>
  <svg viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="aria">
    <defs>
      <radialGradient id="gh-warm" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="0.65" stop-color="var(--c-accent)" stop-opacity="0.05" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="gh-cool" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.16" />
        <stop offset="0.65" stop-color="var(--c-accent-2)" stop-opacity="0.05" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="gh-divider" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" stop-opacity="0" />
        <stop offset="0.45" stop-color="var(--c-text-dim)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--c-neutral-500)" stop-opacity="0" />
      </linearGradient>
      <filter id="gh-orbit" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.8" /></filter>
    </defs>
    <rect x="12" y="42" width="196" height="180" rx="20" fill="url(#gh-warm)" />
    <rect x="232" y="42" width="196" height="180" rx="20" fill="url(#gh-cool)" />
    <line x1="220" y1="36" x2="220" y2="252" stroke="url(#gh-divider)" stroke-width="1.2" />
    <circle
      v-for="r in GEO_ORBITS"
      :key="`glow-g${r}`"
      :cx="GEO.cx"
      :cy="GEO.cy"
      :r="r"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="3"
      opacity="0.3"
      filter="url(#gh-orbit)"
    />
    <circle
      v-for="r in GEO_ORBITS"
      :key="`g${r}`"
      :cx="GEO.cx"
      :cy="GEO.cy"
      :r="r"
      fill="none"
      stroke="var(--c-neutral-500)"
      stroke-width="1.2"
      stroke-dasharray="3 6"
      opacity="0.56"
    />
    <CelestialSun :x="GEO_SUN.x" :y="GEO_SUN.y" :r="13" />
    <CelestialMoon :x="GEO_MOON.x" :y="GEO_MOON.y" :r="8" />
    <CelestialPlanet :x="GEO_PLANET.x" :y="GEO_PLANET.y" :r="9" variant="red" />
    <CelestialEarth :x="GEO.cx" :y="GEO.cy" :r="28" label="地球" :label-size="16" />
    <rect x="78" y="243" width="64" height="24" rx="12" fill="var(--c-accent)" opacity="0.12" stroke="var(--c-accent)" stroke-opacity="0.4" stroke-width="1" />
    <text x="110" y="261" text-anchor="middle" font-size="18" font-family="KaTeX_Main" fill="var(--c-accent)">地心说</text>
    <circle
      v-for="r in HELIO_ORBITS"
      :key="`glow-h${r}`"
      :cx="HELIO.cx"
      :cy="HELIO.cy"
      :r="r"
      fill="none"
      stroke="var(--c-accent-2)"
      stroke-width="3"
      opacity="0.3"
      filter="url(#gh-orbit)"
    />
    <circle
      v-for="r in HELIO_ORBITS"
      :key="`h${r}`"
      :cx="HELIO.cx"
      :cy="HELIO.cy"
      :r="r"
      fill="none"
      stroke="var(--c-neutral-500)"
      stroke-width="1.2"
      stroke-dasharray="3 6"
      opacity="0.56"
    />
    <CelestialEarth :x="HELIO_EARTH.x" :y="HELIO_EARTH.y" :r="13" label="地球" :label-size="16" />
    <CelestialPlanet :x="HELIO_PLANET.x" :y="HELIO_PLANET.y" :r="9" variant="red" label="行星" :label-size="16" />
    <CelestialSun :x="HELIO.cx" :y="HELIO.cy" :r="17" label="太阳" :label-size="16" />
    <rect
      x="298"
      y="243"
      width="64"
      height="24"
      rx="12"
      fill="var(--c-accent-2)"
      opacity="0.12"
      stroke="var(--c-accent-2)"
      stroke-opacity="0.4"
      stroke-width="1"
    />
    <text x="330" y="261" text-anchor="middle" font-size="18" font-family="KaTeX_Main" fill="var(--c-accent-2)">日心说</text>
  </svg>
</template>
