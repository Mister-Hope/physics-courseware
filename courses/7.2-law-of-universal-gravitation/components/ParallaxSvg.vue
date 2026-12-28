<!-- 月—地检验（第 6 页）：视差法测月地距离 —— 相距 L 的两地同时观测月球，两条视线的夹角 p 就是视差角 -->
<script setup lang="ts">
/** 地球与两个观测点 */
const EARTH = { x: 85, y: 205 };
const EARTH_R = 48;
const A = { x: EARTH.x + EARTH_R * 0.34, y: EARTH.y + EARTH_R * 0.94 };
const B = { x: EARTH.x - EARTH_R * 0.34, y: EARTH.y - EARTH_R * 0.94 };

/** 月球 */
const MOON = { x: 470, y: 80 };
const MOON_R = 14;

/**
 * 两点之间的单位方向向量
 *
 * @param from - 起点
 * @param to - 终点
 * @returns 从起点指向终点的单位向量
 */
const unit = (from: { x: number; y: number }, to: { x: number; y: number }): { x: number; y: number } => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;

  return { x: dx / length, y: dy / length };
};
const dirFromMoonToA = unit(MOON, A);
const dirFromMoonToB = unit(MOON, B);
const ARC_R = 60;
const arcStart = { x: MOON.x + dirFromMoonToA.x * ARC_R, y: MOON.y + dirFromMoonToA.y * ARC_R };
const arcEnd = { x: MOON.x + dirFromMoonToB.x * ARC_R, y: MOON.y + dirFromMoonToB.y * ARC_R };
const pLabel = {
  x: MOON.x + ((dirFromMoonToA.x + dirFromMoonToB.x) / 2) * 82 * 1.08,
  y: MOON.y + ((dirFromMoonToA.y + dirFromMoonToB.y) / 2) * 82 * 1.08,
};

/** 地心到月心的距离 r 的标记位置（放在连线的中垂方向上） */
const rLabel = ((): { x: number; y: number; mid: { x: number; y: number } } => {
  const d = unit(EARTH, MOON);
  const mid = { x: (EARTH.x + MOON.x) / 2, y: (EARTH.y + MOON.y) / 2 };

  return { x: mid.x + d.y * 26, y: mid.y - d.x * 26, mid };
})();
</script>

<template>
  <svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" role="img" class="pa-svg">
    <defs>
      <radialGradient id="pa-bg" cx="72%" cy="32%" r="82%">
        <stop offset="0" stop-color="#152544" />
        <stop offset="0.58" stop-color="#0b1328" />
        <stop offset="1" stop-color="#080e1c" />
      </radialGradient>
      <linearGradient id="pa-la" gradientUnits="userSpaceOnUse" :x1="A.x" :y1="A.y" :x2="MOON.x" :y2="MOON.y">
        <stop offset="0" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#bae6fd" stop-opacity="0.8" />
      </linearGradient>
      <linearGradient id="pa-lb" gradientUnits="userSpaceOnUse" :x1="B.x" :y1="B.y" :x2="MOON.x" :y2="MOON.y">
        <stop offset="0" stop-color="#e2a846" />
        <stop offset="1" stop-color="#fde68a" stop-opacity="0.8" />
      </linearGradient>
      <linearGradient id="pa-r" gradientUnits="userSpaceOnUse" :x1="EARTH.x" :y1="EARTH.y" :x2="MOON.x" :y2="MOON.y">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#e2e8f0" />
      </linearGradient>
      <radialGradient id="pa-moonhalo" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#e0f2fe" stop-opacity="0.32" />
        <stop offset="0.55" stop-color="#cbd5e1" stop-opacity="0.12" />
        <stop offset="1" stop-color="#cbd5e1" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pa-earthhalo" cx="50%" cy="50%" r="50%">
        <stop offset="0.52" stop-color="#60a5fa" stop-opacity="0.3" />
        <stop offset="0.8" stop-color="#60a5fa" stop-opacity="0.1" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="pa-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="pa-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>

    <!-- 深空观测窗 -->
    <rect x="2" y="2" width="556" height="296" rx="22" fill="url(#pa-bg)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <g fill="#e2e8f0">
      <circle cx="168" cy="38" r="1.5" opacity="0.5" />
      <circle cx="236" cy="66" r="1.2" opacity="0.4" />
      <circle cx="308" cy="34" r="1.4" opacity="0.44" />
      <circle cx="396" cy="48" r="1.1" opacity="0.36" />
      <circle cx="520" cy="54" r="1.3" opacity="0.42" />
      <circle cx="528" cy="132" r="1.1" opacity="0.34" />
      <circle cx="434" cy="116" r="1" opacity="0.32" />
      <circle cx="180" cy="112" r="1.1" opacity="0.34" />
      <circle cx="274" cy="262" r="1.3" opacity="0.34" />
      <circle cx="360" cy="234" r="1" opacity="0.3" />
      <circle cx="504" cy="264" r="1.2" opacity="0.34" />
      <circle cx="154" cy="276" r="1" opacity="0.3" />
    </g>

    <!-- 大气/月球光晕 -->
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="EARTH_R + 22" fill="url(#pa-earthhalo)" />
    <circle :cx="MOON.x" :cy="MOON.y" :r="MOON_R + 30" fill="url(#pa-moonhalo)" class="pa-moon-glow" />

    <!-- 地心到月心的距离 -->
    <line :x1="EARTH.x" :y1="EARTH.y" :x2="MOON.x" :y2="MOON.y" stroke="url(#pa-r)" stroke-width="1.6" stroke-dasharray="7 6" opacity="0.8" />
    <text
      :x="rLabel.x"
      :y="rLabel.y"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="21"
      fill="#dbeafe"
      stroke="#0b1328"
      stroke-width="4.4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      r
    </text>

    <!-- 两地的视线：渐变底线 + 流动虚线高光 -->
    <line :x1="A.x" :y1="A.y" :x2="MOON.x" :y2="MOON.y" stroke="url(#pa-la)" stroke-width="1.9" opacity="0.95" />
    <line :x1="B.x" :y1="B.y" :x2="MOON.x" :y2="MOON.y" stroke="url(#pa-lb)" stroke-width="1.9" opacity="0.95" />
    <line
      :x1="A.x"
      :y1="A.y"
      :x2="MOON.x"
      :y2="MOON.y"
      stroke="#e0f2fe"
      stroke-width="2.2"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="7 93"
      class="pa-flow-a"
    />
    <line
      :x1="B.x"
      :y1="B.y"
      :x2="MOON.x"
      :y2="MOON.y"
      stroke="#fff7d6"
      stroke-width="2.2"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="7 93"
      class="pa-flow-b"
    />

    <!-- 基线 AB -->
    <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" class="pa-base" />
    <circle :cx="A.x" :cy="A.y" r="8" fill="#60a5fa" opacity="0.45" filter="url(#pa-soft)" />
    <circle :cx="B.x" :cy="B.y" r="8" fill="#e2a846" opacity="0.45" filter="url(#pa-soft)" />

    <!-- 视差角 p -->
    <path
      :d="`M ${arcStart.x} ${arcStart.y} A ${ARC_R} ${ARC_R} 0 0 1 ${arcEnd.x} ${arcEnd.y}`"
      fill="none"
      stroke="#2dd4bf"
      stroke-width="2.8"
      stroke-linecap="round"
      filter="url(#pa-glow)"
    />
    <text
      :x="pLabel.x"
      :y="pLabel.y"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="23"
      fill="#5eead4"
      stroke="#0b1328"
      stroke-width="4.4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      p
    </text>

    <!-- 地球与观测点 -->
    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="EARTH_R" />
    <circle :cx="A.x" :cy="A.y" r="5.2" fill="#bfdbfe" stroke="#3b82f6" stroke-width="1.2" />
    <circle :cx="B.x" :cy="B.y" r="5.2" fill="#fde68a" stroke="#d97706" stroke-width="1.2" />
    <text :x="A.x - 10" :y="A.y + 22" text-anchor="middle" font-size="16" font-weight="600" fill="#93c5fd" class="pa-halo">A</text>
    <text :x="B.x - 12" :y="B.y - 6" text-anchor="middle" font-size="16" font-weight="600" fill="#fcd34d" class="pa-halo">B</text>
    <text :x="A.x + 16" :y="A.y + 8" font-size="15" fill="#cbd5e1" class="pa-halo">基线 L</text>

    <!-- 月球 -->
    <CelestialMoon :x="MOON.x" :y="MOON.y" :r="MOON_R" label="月球" :label-dy="-30" :label-size="15" />
  </svg>
</template>

<style scoped>
.pa-svg {
  display: block;
  width: 100%;
  height: auto;
}

.pa-halo {
  paint-order: stroke;
  stroke: #0b1328;
  stroke-linejoin: round;
  stroke-width: 3.4px;
}

.pa-flow-a {
  animation: pa-flow 4.2s linear infinite;
}

.pa-flow-b {
  animation: pa-flow 4.9s linear infinite;
}

.pa-base {
  animation: pa-base 3.2s linear infinite;
}

.pa-moon-glow {
  animation: pa-breathe 3.8s ease-in-out infinite;
}

@keyframes pa-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -100;
  }
}

@keyframes pa-base {
  to {
    stroke-dashoffset: -18;
  }
}

@keyframes pa-breathe {
  0%,
  100% {
    opacity: 0.72;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pa-flow-a,
  .pa-flow-b,
  .pa-base,
  .pa-moon-glow {
    animation: none;
  }
}
</style>
