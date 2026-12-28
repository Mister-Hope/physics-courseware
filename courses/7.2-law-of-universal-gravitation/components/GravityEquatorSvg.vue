<!-- 重力与万有引力（第 11 页，赤道）：赤道上三个力方向相同，万有引力提供重力和随地球自转所需的向心力 —— F引 = mg + F向，所以测得的重力略小于万有引力（图中已把向心力放大） -->
<script setup lang="ts">
/** 地球与赤道上的物体 */
const EARTH = { x: 270, y: 165 };
const EARTH_R = 105;
const OBJECT = { x: EARTH.x + EARTH_R, y: EARTH.y };

/** 三条力的箭头：都从物体指向地心方向（赤道上三者方向相同），纵向错开一点方便看清 */
const ARROW_LEN = { gravity: 160, weight: 130, centripetal: 30 };
/**
 * 由箭头长度与纵向偏移，生成一条从物体出发、指向地心方向的力
 *
 * @param length - 箭头长度（viewBox 用户单位）
 * @param dy - 相对物体中心的纵向偏移（为了三条力错开看清）
 * @returns 箭头起点与终点
 */
const arrow = (length: number, dy: number): { from: { x: number; y: number }; to: { x: number; y: number } } => ({
  from: { x: OBJECT.x, y: OBJECT.y + dy },
  to: { x: OBJECT.x - length, y: OBJECT.y + dy },
});
const gravityArrow = arrow(ARROW_LEN.gravity, -15);
const weightArrow = arrow(ARROW_LEN.weight, 3);
const centripetalArrow = arrow(ARROW_LEN.centripetal, 21);
</script>

<template>
  <svg viewBox="0 0 560 330" xmlns="http://www.w3.org/2000/svg" role="img" class="eq-svg">
    <defs>
      <radialGradient id="eq-bg" cx="48%" cy="50%" r="75%">
        <stop offset="0" stop-color="#12203c" />
        <stop offset="0.65" stop-color="#0b1328" />
        <stop offset="1" stop-color="#080e1c" />
      </radialGradient>
      <radialGradient id="eq-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.28" />
        <stop offset="0.82" stop-color="#60a5fa" stop-opacity="0.1" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="eq-axis" gradientUnits="userSpaceOnUse" x1="270" y1="18" x2="270" y2="300">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="0.5" stop-color="#93c5fd" stop-opacity="0.7" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="eq-rot" gradientUnits="userSpaceOnUse" x1="206" y1="52" x2="334" y2="52">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.25" />
        <stop offset="0.5" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.25" />
      </linearGradient>
      <linearGradient id="eq-eqline" gradientUnits="userSpaceOnUse" x1="171" y1="165" x2="369" y2="165">
        <stop offset="0" stop-color="#cbd5e1" stop-opacity="0.15" />
        <stop offset="0.5" stop-color="#e2e8f0" stop-opacity="0.8" />
        <stop offset="1" stop-color="#cbd5e1" stop-opacity="0.15" />
      </linearGradient>
      <radialGradient id="eq-object" cx="34%" cy="30%" r="78%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.5" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <filter id="eq-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="eq-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>

    <!-- 深空观测窗 -->
    <rect x="2" y="2" width="556" height="326" rx="22" fill="url(#eq-bg)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <g fill="#e2e8f0">
      <circle cx="34" cy="40" r="1.4" opacity="0.46" />
      <circle cx="94" cy="238" r="1.2" opacity="0.36" />
      <circle cx="48" cy="292" r="1.3" opacity="0.32" />
      <circle cx="512" cy="34" r="1.4" opacity="0.42" />
      <circle cx="530" cy="112" r="1" opacity="0.38" />
      <circle cx="506" cy="292" r="1.3" opacity="0.34" />
      <circle cx="438" cy="58" r="1" opacity="0.36" />
      <circle cx="92" cy="84" r="1" opacity="0.34" />
    </g>

    <!-- 地球大气外晕 -->
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="EARTH_R + 26" fill="url(#eq-halo)" />

    <!-- 地轴与自转 -->
    <line :x1="EARTH.x" y1="18" :x2="EARTH.x" y2="304" stroke="url(#eq-axis)" stroke-width="1.6" stroke-dasharray="7 6" />
    <text :x="EARTH.x" y="15" text-anchor="middle" font-size="15" fill="#93c5fd">地轴</text>
    <ellipse
      :cx="EARTH.x"
      cy="52"
      rx="64"
      ry="18"
      fill="none"
      stroke="url(#eq-rot)"
      stroke-width="1.8"
      stroke-dasharray="7 6"
      stroke-linecap="round"
      class="eq-spin"
    />
    <polygon :points="`${EARTH.x + 64},52 ${EARTH.x + 55},46 ${EARTH.x + 57},59`" fill="#93c5fd" />

    <!-- 赤道 -->
    <line
      :x1="EARTH.x - EARTH_R + 6"
      :y1="EARTH.y"
      :x2="EARTH.x + EARTH_R - 6"
      :y2="EARTH.y"
      stroke="url(#eq-eqline)"
      stroke-width="1.6"
      stroke-dasharray="6 5"
    />
    <text :x="EARTH.x - EARTH_R - 6" :y="EARTH.y + 6" text-anchor="end" font-size="15" fill="#cbd5e1">赤道</text>

    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="EARTH_R" />
    <text :x="EARTH.x - 14" y="304" text-anchor="end" font-size="15" fill="#94a3b8">地球</text>

    <!-- 赤道上的物体：柔光 + 立体金球 -->
    <circle :cx="OBJECT.x" :cy="OBJECT.y" r="22" fill="#fbbf24" opacity="0.36" filter="url(#eq-soft)" />
    <circle :cx="OBJECT.x" :cy="OBJECT.y" r="13" fill="none" stroke="#fbbf24" stroke-width="1.2" opacity="0.45" />
    <circle :cx="OBJECT.x" :cy="OBJECT.y" r="10" fill="url(#eq-object)" stroke="#fde68a" stroke-width="1.4" />

    <!-- 三个力：方向都指向地心 -->
    <g filter="url(#eq-glow)">
      <CourseArrow :from="gravityArrow.from" :to="gravityArrow.to" stroke="#fb7185" :stroke-width="3.4" />
      <CourseArrow :from="weightArrow.from" :to="weightArrow.to" stroke="#fbbf24" :stroke-width="3.4" />
      <CourseArrow :from="centripetalArrow.from" :to="centripetalArrow.to" stroke="#60a5fa" :stroke-width="3.4" />
    </g>

    <text :x="OBJECT.x + 18" :y="OBJECT.y - 12" font-size="16" font-weight="600" fill="#fda4af" class="eq-halo">万有引力</text>
    <text :x="OBJECT.x + 18" :y="OBJECT.y + 8" font-size="16" font-weight="600" fill="#fcd34d" class="eq-halo">重力</text>
    <text :x="OBJECT.x + 18" :y="OBJECT.y + 28" font-size="16" font-weight="600" fill="#93c5fd" class="eq-halo">向心力</text>
  </svg>
</template>

<style scoped>
.eq-svg {
  display: block;
  width: 100%;
  height: auto;
}

.eq-halo {
  paint-order: stroke;
  stroke: #0b1328;
  stroke-linejoin: round;
  stroke-width: 3.4px;
}

.eq-spin {
  animation: eq-spin 8s linear infinite;
}

@keyframes eq-spin {
  to {
    stroke-dashoffset: -52;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eq-spin {
    animation: none;
  }
}
</style>
