<script setup lang="ts">
/**
 * 第 7 页示意图：万有引力势能——地球与距地心 r 处的物体。
 *
 * 地球用共享组件 CelestialEarth（禁止手画地球）；虚线圈是以地心为圆心、过物体的圆，半径即 r。
 */
const EARTH = { x: 130, y: 120 };
const OBJ = { x: 420, y: 60 };
/** 地心到物体的距离（即 r），用作虚线圈半径 */
const R = Math.hypot(OBJ.x - EARTH.x, OBJ.y - EARTH.y);
const MID = { x: (EARTH.x + OBJ.x) / 2, y: (EARTH.y + OBJ.y) / 2 };
const RAY_FROM = { x: EARTH.x + (48 * (OBJ.x - EARTH.x)) / R, y: EARTH.y + (48 * (OBJ.y - EARTH.y)) / R };
const RAY_TO = { x: OBJ.x - (12 * (OBJ.x - EARTH.x)) / R, y: OBJ.y - (12 * (OBJ.y - EARTH.y)) / R };
</script>

<template>
  <svg
    viewBox="0 0 580 220"
    width="100%"
    style="display: block; max-width: 400px; margin: 0 auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="地球与距地心距离为 r 的物体"
  >
    <defs>
      <radialGradient id="gf-ball" cx="0.36" cy="0.3" r="0.8">
        <stop stop-color="#fff5cc" />
        <stop offset="0.4" stop-color="#f0b858" />
        <stop offset="1" stop-color="#b76815" />
      </radialGradient>
      <filter id="gf-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
    </defs>
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="R" fill="none" stroke="#cbd5e1" stroke-width="1.7" stroke-dasharray="3 8" stroke-linecap="round" opacity="0.7" />
    <line
      :x1="EARTH.x"
      :y1="EARTH.y"
      :x2="OBJ.x"
      :y2="OBJ.y"
      stroke="#e2a846"
      stroke-width="2.4"
      stroke-dasharray="9 6"
      stroke-linecap="round"
      opacity="0.92"
    />
    <CourseArrow :from="RAY_FROM" :to="RAY_TO" stroke="#e2a846" :stroke-width="2.4" />
    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="42" label="地球" :label-size="18" />
    <circle :cx="OBJ.x" :cy="OBJ.y" r="24" fill="#f0b858" opacity="0.35" filter="url(#gf-glow)" class="gf-breathe" />
    <circle :cx="OBJ.x" :cy="OBJ.y" r="10.5" fill="url(#gf-ball)" stroke="#fde68a" stroke-width="1.2" />
    <ellipse :cx="OBJ.x - 3.4" :cy="OBJ.y - 3.4" rx="3.2" ry="2" fill="#fffbe6" opacity="0.8" transform="rotate(-25 416.6 56.6)" />
    <g class="gf-halo" font-size="23">
      <text :x="MID.x + 10" :y="MID.y - 12" fill="#f6c65b" font-family="KaTeX_Math" font-style="italic" font-weight="600">r</text>
      <text :x="OBJ.x + 20" :y="OBJ.y + 8" fill="#f1f5f9" font-family="KaTeX_Math" font-style="italic" font-weight="600">m</text>
    </g>
  </svg>
</template>

<style scoped>
.gf-halo {
  paint-order: stroke;
  stroke: #0b1020;
  stroke-linejoin: round;
  stroke-width: 4px;
}

.gf-breathe {
  animation: gf-breathe 3.2s ease-in-out infinite;
}

@keyframes gf-breathe {
  0%,
  100% {
    opacity: 0.48;
  }

  50% {
    opacity: 0.88;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gf-breathe {
    opacity: 0.66;
    animation: none;
  }
}
</style>
