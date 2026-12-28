<script setup lang="ts">
/** 第 2 页：天圆地方——古人把天看成一个扣在地上的圆形穹盖（“天圆如张盖”），把地看成一块方形的棋盘（“地方如棋局”）。 日月就挂在这层“天”上运行，所以古人相信天体的运动必然是最完美、最和谐的匀速圆周运动。 */
const DOME = { cx: 210, cy: 215, r: 158 };
/**
 * 穹盖（圆弧）上横坐标为 x 处的纵坐标——日月就画在这条弧上
 *
 * @param x - 横坐标
 * @returns 圆弧上的纵坐标
 */
const arcY = (x: number): number => DOME.cy - Math.sqrt(DOME.r * DOME.r - (x - DOME.cx) ** 2);
const SUN = { x: 140, y: arcY(140) + 4 };
const MOON = { x: 274, y: arcY(274) + 4 };
/** 方形的大地（“棋局”上的格线） */
const GROUND = { x: 108, y: 215, w: 204, h: 60 };
const STARS = [
  { x: 210, y: 118 },
  { x: 168, y: 152 },
  { x: 254, y: 150 },
  { x: 126, y: 190 },
];
</script>

<template>
  <svg
    viewBox="0 0 420 300"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="天圆地方示意图：半圆形穹盖上挂着太阳和月亮，星辰点缀其间；下方方形棋盘格代表大地。"
  >
    <defs>
      <radialGradient id="tyd-sky" cx="50%" cy="92%" r="70%">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.18" />
        <stop offset="0.5" stop-color="var(--c-accent-2)" stop-opacity="0.09" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.02" />
      </radialGradient>
      <linearGradient id="tyd-rim" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.45" />
        <stop offset="0.52" stop-color="var(--c-accent)" stop-opacity="0.8" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.45" />
      </linearGradient>
      <linearGradient id="tyd-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.14" />
        <stop offset="0.22" stop-color="var(--c-surface-solid)" stop-opacity="0.9" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.8" />
      </linearGradient>
      <linearGradient id="tyd-grid" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.25" />
        <stop offset="0.5" stop-color="var(--c-accent-2)" stop-opacity="0.85" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.25" />
      </linearGradient>
      <filter id="tyd-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
    <path :d="`M ${DOME.cx - DOME.r} ${DOME.cy} A ${DOME.r} ${DOME.r} 0 0 1 ${DOME.cx + DOME.r} ${DOME.cy} Z`" fill="url(#tyd-sky)" />
    <path
      :d="`M ${DOME.cx - DOME.r + 10} ${DOME.cy - 3} A ${DOME.r - 10} ${DOME.r - 10} 0 0 1 ${DOME.cx + DOME.r - 10} ${DOME.cy - 3}`"
      fill="none"
      stroke="var(--c-accent-2)"
      stroke-width="4"
      opacity="0.24"
      filter="url(#tyd-glow)"
    />
    <path
      :d="`M ${DOME.cx - DOME.r} ${DOME.cy} A ${DOME.r} ${DOME.r} 0 0 1 ${DOME.cx + DOME.r} ${DOME.cy}`"
      fill="none"
      stroke="url(#tyd-rim)"
      stroke-width="2.4"
      stroke-linecap="round"
    />
    <path
      :d="`M ${DOME.cx - DOME.r - 9} ${DOME.cy + 2} H ${DOME.cx - DOME.r + 9} M ${DOME.cx + DOME.r - 9} ${DOME.cy + 2} H ${DOME.cx + DOME.r + 9}`"
      stroke="var(--c-accent-2)"
      stroke-width="2.2"
      stroke-linecap="round"
      opacity="0.6"
    />
    <g stroke="var(--c-accent-2)" stroke-width="0.9" opacity="0.22">
      <path d="M168 152 L210 118 L254 150 L168 152" fill="none" />
      <path d="M126 190 L168 152" fill="none" />
      <path d="M254 150 L292 176" fill="none" />
      <path d="M210 118 L292 176" fill="none" stroke-dasharray="2 5" />
    </g>
    <g stroke-width="1.2" stroke-linecap="round">
      <g v-for="(star, index) in STARS" :key="`ray-${index}`" :transform="`translate(${star.x} ${star.y})`" stroke="var(--c-text)" opacity="0.55">
        <line x1="-4.5" y1="0" x2="4.5" y2="0" />
        <line x1="0" y1="-4.5" x2="0" y2="4.5" />
      </g>
      <g v-for="(star, index) in STARS" :key="`core-${index}`" :transform="`translate(${star.x} ${star.y})`">
        <circle r="2.1" fill="var(--c-text)" opacity="0.82" />
      </g>
    </g>
    <g opacity="0.65" fill="var(--c-accent-light)">
      <circle cx="238" cy="190" r="1.4" />
      <circle cx="182" cy="176" r="1.2" />
      <circle cx="304" cy="204" r="1.4" />
      <circle cx="132" cy="166" r="1.2" />
    </g>
    <CelestialSun :x="SUN.x" :y="SUN.y" :r="15" />
    <CelestialMoon :x="MOON.x" :y="MOON.y" :r="11" />
    <rect
      :x="GROUND.x - 4"
      :y="GROUND.y + 4"
      :width="GROUND.w + 8"
      :height="GROUND.h + 6"
      rx="6"
      fill="var(--c-accent-2)"
      opacity="0.16"
      filter="url(#tyd-glow)"
    />
    <rect :x="GROUND.x" :y="GROUND.y" :width="GROUND.w" :height="GROUND.h" rx="3" fill="url(#tyd-ground)" stroke="var(--c-neutral-500)" stroke-width="2" />
    <line :x1="GROUND.x + 2" :y1="GROUND.y + 1.5" :x2="GROUND.x + GROUND.w - 2" :y2="GROUND.y + 1.5" stroke="var(--c-accent)" stroke-width="1" opacity="0.65" />
    <g stroke="url(#tyd-grid)" stroke-width="1.4" opacity="0.65" stroke-linecap="round">
      <line :x1="GROUND.x + GROUND.w / 3" :y1="GROUND.y" :x2="GROUND.x + GROUND.w / 3" :y2="GROUND.y + GROUND.h" />
      <line :x1="GROUND.x + (GROUND.w * 2) / 3" :y1="GROUND.y" :x2="GROUND.x + (GROUND.w * 2) / 3" :y2="GROUND.y + GROUND.h" />
      <line :x1="GROUND.x" :y1="GROUND.y + GROUND.h / 2" :x2="GROUND.x + GROUND.w" :y2="GROUND.y + GROUND.h / 2" />
    </g>
    <circle :cx="GROUND.x + GROUND.w / 2" :cy="GROUND.y + 15" r="2.5" fill="var(--c-accent-2)" opacity="0.8" />
    <circle :cx="GROUND.x + GROUND.w / 6" :cy="GROUND.y + GROUND.h / 2" r="2" fill="var(--c-accent)" opacity="0.6" />
    <circle :cx="GROUND.x + (GROUND.w * 5) / 6" :cy="GROUND.y + GROUND.h / 2" r="2" fill="var(--c-accent)" opacity="0.6" />
    <text x="210" y="112" text-anchor="middle" font-size="30" font-family="KaTeX_Main" fill="var(--c-accent)" class="tyd-title">天</text>
    <text x="210" y="256" text-anchor="middle" font-size="21" font-family="KaTeX_Main" fill="var(--c-accent-2)" class="tyd-title">地</text>
  </svg>
</template>

<style scoped>
.tyd-title {
  paint-order: stroke;
  stroke: var(--c-bg);
  stroke-linejoin: round;
  stroke-width: 4px;
}
</style>
