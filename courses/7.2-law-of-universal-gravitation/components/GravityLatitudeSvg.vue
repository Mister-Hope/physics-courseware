<!-- 重力与万有引力（第 12 页，一般纬度）：物体随地球自转需要指向地轴的向心力，重力是万有引力减去向心力后的结果 —— 两者大小不等、方向也不同（图中把向心力放大，便于看清） -->
<script setup lang="ts">
import { computed } from "vue";

/** 地球 */
const EARTH = { x: 300, y: 180 };
const EARTH_R = 115;

/** 物体在纬度 45° 处 */
const LATITUDE = 45;
const latRad = (LATITUDE * Math.PI) / 180;
const P = {
  x: EARTH.x + EARTH_R * Math.cos(latRad),
  y: EARTH.y - EARTH_R * Math.sin(latRad),
};

/** 万有引力：沿地心连线，指向地心 */
const GRAVITY_LEN = 110;
const gravityTip = computed(() => {
  const dx = EARTH.x - P.x;
  const dy = EARTH.y - P.y;
  const len = Math.hypot(dx, dy) || 1;

  return { x: P.x + (dx / len) * GRAVITY_LEN, y: P.y + (dy / len) * GRAVITY_LEN };
});

/** 向心力：垂直于地轴、指向地轴（图中放大） */
const CENTRIPETAL_LEN = 70;
const centripetalTip = { x: P.x - CENTRIPETAL_LEN, y: P.y };

/** 重力 = 万有引力 − 向心力（矢量差） */
const weightTip = computed(() => ({
  x: gravityTip.value.x - centripetalTip.x + P.x,
  y: gravityTip.value.y - centripetalTip.y + P.y,
}));
</script>

<template>
  <svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg" role="img" class="gl-svg">
    <defs>
      <radialGradient id="gl-bg" cx="54%" cy="52%" r="75%">
        <stop offset="0" stop-color="#12203c" />
        <stop offset="0.65" stop-color="#0b1328" />
        <stop offset="1" stop-color="#080e1c" />
      </radialGradient>
      <radialGradient id="gl-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.28" />
        <stop offset="0.82" stop-color="#60a5fa" stop-opacity="0.1" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="gl-axis" gradientUnits="userSpaceOnUse" x1="300" y1="26" x2="300" y2="330">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="0.5" stop-color="#93c5fd" stop-opacity="0.7" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="gl-rot" gradientUnits="userSpaceOnUse" x1="232" y1="70" x2="368" y2="70">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.25" />
        <stop offset="0.5" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.25" />
      </linearGradient>
      <radialGradient id="gl-object" cx="34%" cy="30%" r="78%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.5" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <filter id="gl-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="gl-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>

    <!-- 深空观测窗 -->
    <rect x="2" y="2" width="556" height="336" rx="22" fill="url(#gl-bg)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <g fill="#e2e8f0">
      <circle cx="42" cy="46" r="1.4" opacity="0.46" />
      <circle cx="96" cy="126" r="1" opacity="0.34" />
      <circle cx="52" cy="268" r="1.3" opacity="0.34" />
      <circle cx="120" cy="308" r="1.1" opacity="0.32" />
      <circle cx="514" cy="40" r="1.4" opacity="0.44" />
      <circle cx="526" cy="150" r="1.1" opacity="0.38" />
      <circle cx="512" cy="286" r="1.3" opacity="0.34" />
      <circle cx="468" cy="314" r="1" opacity="0.32" />
      <circle cx="152" cy="232" r="1" opacity="0.3" />
    </g>

    <!-- 地球大气外晕 -->
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="EARTH_R + 26" fill="url(#gl-halo)" />

    <!-- 地轴与自转 -->
    <line :x1="EARTH.x" y1="26" :x2="EARTH.x" y2="330" stroke="url(#gl-axis)" stroke-width="1.6" stroke-dasharray="7 6" />
    <text :x="EARTH.x" y="23" text-anchor="middle" font-size="15" fill="#93c5fd">地轴</text>
    <ellipse
      :cx="EARTH.x"
      cy="70"
      rx="68"
      ry="18"
      fill="none"
      stroke="url(#gl-rot)"
      stroke-width="1.8"
      stroke-dasharray="7 6"
      stroke-linecap="round"
      class="gl-spin"
    />
    <polygon :points="`${EARTH.x + 68},70 ${EARTH.x + 59},64 ${EARTH.x + 61},77`" fill="#93c5fd" />

    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="EARTH_R" />

    <!-- 物体：柔光 + 立体金球 -->
    <circle :cx="P.x" :cy="P.y" r="22" fill="#fbbf24" opacity="0.36" filter="url(#gl-soft)" />
    <circle :cx="P.x" :cy="P.y" r="13" fill="none" stroke="#fbbf24" stroke-width="1.2" opacity="0.45" />
    <circle :cx="P.x" :cy="P.y" r="10" fill="url(#gl-object)" stroke="#fde68a" stroke-width="1.4" />

    <!-- 矢量关系：万有引力 = 重力 + 向心力（虚线补成三角形） -->
    <line
      :x1="weightTip.x"
      :y1="weightTip.y"
      :x2="gravityTip.x"
      :y2="gravityTip.y"
      stroke="#cbd5e1"
      stroke-opacity="0.72"
      stroke-width="1.8"
      stroke-dasharray="6 5"
    />
    <line
      :x1="centripetalTip.x"
      :y1="centripetalTip.y"
      :x2="gravityTip.x"
      :y2="gravityTip.y"
      stroke="#cbd5e1"
      stroke-opacity="0.72"
      stroke-width="1.8"
      stroke-dasharray="6 5"
    />

    <g filter="url(#gl-glow)">
      <CourseArrow :from="P" :to="gravityTip" stroke="#fb7185" :stroke-width="3.4" />
      <CourseArrow :from="P" :to="weightTip" stroke="#fbbf24" :stroke-width="3.4" />
      <CourseArrow :from="P" :to="centripetalTip" stroke="#60a5fa" :stroke-width="3.4" />
    </g>

    <text :x="396" y="94" font-size="16" font-weight="600" fill="#fcd34d" class="gl-halo">物体</text>
    <text :x="346" y="84" text-anchor="middle" font-size="16" font-weight="600" fill="#93c5fd" class="gl-halo">向心力</text>
    <text :x="392" y="146" font-size="16" font-weight="600" fill="#fcd34d" class="gl-halo">重力</text>
    <text :x="292" y="204" text-anchor="end" font-size="16" font-weight="600" fill="#fda4af" class="gl-halo">万有引力</text>
  </svg>
</template>

<style scoped>
.gl-svg {
  display: block;
  width: 100%;
  height: auto;
}

.gl-halo {
  paint-order: stroke;
  stroke: #0b1328;
  stroke-linejoin: round;
  stroke-width: 3.4px;
}

.gl-spin {
  animation: gl-spin 8s linear infinite;
}

@keyframes gl-spin {
  to {
    stroke-dashoffset: -52;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gl-spin {
    animation: none;
  }
}
</style>
