<!-- 行星绕太阳运动（第 3、5 页）：轨道按圆处理，速度沿切线，引力沿两者连线指向太阳；相互吸引时太阳同样受到行星的引力 -->
<script setup lang="ts">
import { computed } from "vue";

const { showForce = false, mutual = false } = defineProps<{
  /** 是否画出引力箭头（点击后才出现） */
  showForce?: boolean;
  /** 是否同时画出太阳受到行星的引力（相互性） */
  mutual?: boolean;
}>();

const SUN = { x: 170, y: 155 };
const SUN_R = 24;
const PLANET_R = 16;
/** 圆轨道半径：行星轨道与圆十分接近，中学一律按圆处理 */
const R = 130;

/** 行星在轨道上的位置（偏角取 -35°，让圆轨道铺满画面） */
const angle = (-35 * Math.PI) / 180;
const planet = computed(() => ({
  x: SUN.x + R * Math.cos(angle),
  y: SUN.y + R * Math.sin(angle),
}));

/** 半径标记 r：放在连线中点附近，沿垂直方向让开一点 */
const radiusLabel = computed(() => {
  const dx = planet.value.x - SUN.x;
  const dy = planet.value.y - SUN.y;
  const len = Math.hypot(dx, dy) || 1;

  // 放在靠近行星一侧、连线上方，避开沿连线的引力箭头与 F 标记
  return { x: SUN.x + dx * 0.7 + (dy / len) * 22, y: SUN.y + dy * 0.7 - (dx / len) * 22 };
});

/** 行星受到的引力：从行星几何中心出发，沿连线指向太阳（尖端落在太阳边缘外一点） */
const forceTo = computed(() => {
  const dx = SUN.x - planet.value.x;
  const dy = SUN.y - planet.value.y;
  const len = Math.hypot(dx, dy) || 1;

  return { x: SUN.x - (dx / len) * (SUN_R + 12), y: SUN.y - (dy / len) * (SUN_R + 12) };
});

/** 太阳受到的引力：从太阳中心出发，沿连线指向行星（尖端落在行星边缘外一点） */
const reactionTo = computed(() => {
  const dx = planet.value.x - SUN.x;
  const dy = planet.value.y - SUN.y;
  const len = Math.hypot(dx, dy) || 1;

  return {
    x: planet.value.x - (dx / len) * (PLANET_R + 10),
    y: planet.value.y - (dy / len) * (PLANET_R + 10),
  };
});

/** 线速度：圆轨道上与半径垂直的切线方向（略小一号，画在物体旁侧） */
const velocityTo = computed(() => {
  const tx = -Math.sin(angle);
  const ty = Math.cos(angle);

  return { x: planet.value.x + tx * 58, y: planet.value.y + ty * 58 };
});
</script>

<template>
  <svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" class="og-svg">
    <defs>
      <radialGradient id="og-bg" cx="38%" cy="52%" r="78%">
        <stop offset="0" stop-color="#152544" />
        <stop offset="0.62" stop-color="#0b1328" />
        <stop offset="1" stop-color="#080e1c" />
      </radialGradient>
      <radialGradient id="og-field" cx="37%" cy="52%" r="52%">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.16" />
        <stop offset="0.7" stop-color="#e2a846" stop-opacity="0.04" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="og-orbit" gradientUnits="userSpaceOnUse" x1="40" y1="80" x2="302" y2="250">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="og-radius" gradientUnits="userSpaceOnUse" x1="170" y1="155" x2="277" y2="80">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <filter id="og-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="og-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
    </defs>

    <!-- 深空观测窗 -->
    <rect x="2" y="2" width="456" height="296" rx="22" fill="url(#og-bg)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <g fill="#e2e8f0">
      <circle cx="32" cy="38" r="1.4" opacity="0.46" />
      <circle cx="418" cy="44" r="1.3" opacity="0.4" />
      <circle cx="432" cy="252" r="1.5" opacity="0.34" />
      <circle cx="46" cy="264" r="1.2" opacity="0.32" />
      <circle cx="398" cy="176" r="1" opacity="0.38" />
      <circle cx="78" cy="66" r="1" opacity="0.36" />
      <circle cx="356" cy="272" r="1.1" opacity="0.32" />
      <circle cx="190" cy="24" r="1.1" opacity="0.34" />
    </g>

    <!-- 圆形轨道：轨道内部柔光、辉光底线、渐变虚线、沿轨流动的微光 -->
    <circle :cx="SUN.x" :cy="SUN.y" :r="R" fill="url(#og-field)" />
    <circle :cx="SUN.x" :cy="SUN.y" :r="R" fill="none" stroke="#e2a846" stroke-width="8" opacity="0.17" filter="url(#og-soft)" />
    <circle
      :cx="SUN.x"
      :cy="SUN.y"
      :r="R"
      fill="none"
      stroke="url(#og-orbit)"
      stroke-width="2.6"
      stroke-dasharray="10 8"
      stroke-linecap="round"
      class="og-orbit"
    />
    <circle
      :cx="SUN.x"
      :cy="SUN.y"
      :r="R"
      fill="none"
      stroke="#fef3c7"
      stroke-width="2.6"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="6 94"
      class="og-flow"
    />

    <!-- 半径连线 -->
    <line :x1="SUN.x" :y1="SUN.y" :x2="planet.x" :y2="planet.y" stroke="url(#og-radius)" stroke-width="1.7" stroke-dasharray="6 5" opacity="0.85" />
    <text
      :x="radiusLabel.x"
      :y="radiusLabel.y"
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

    <!-- 太阳与行星：先铺一层柔光，再放共享天体 -->
    <circle :cx="SUN.x" :cy="SUN.y" :r="SUN_R + 18" fill="#fbbf24" opacity="0.24" filter="url(#og-soft)" />
    <circle :cx="planet.x" :cy="planet.y" :r="PLANET_R + 15" fill="#f87171" opacity="0.34" filter="url(#og-soft)" class="og-planet-halo" />
    <CelestialSun :x="SUN.x" :y="SUN.y" :r="SUN_R" label="太阳" :label-size="15" />
    <CelestialPlanet :x="planet.x" :y="planet.y" :r="PLANET_R" variant="red" :label="''" />
    <text
      :x="planet.x + 22"
      :y="planet.y + 4"
      font-size="15"
      font-weight="600"
      fill="#fecaca"
      stroke="#0b1328"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      行星
    </text>

    <!-- 线速度：沿圆轨道切线，略小一号；标在箭头末端外侧，避开行星名称 -->
    <CourseArrow :from="planet" :to="velocityTo" stroke="#60a5fa" :stroke-width="2.8" label="v" :label-dx="18" :label-dy="12" />

    <!-- 行星受到的引力：从行星中心指向太阳（充当向心力）；标在箭头右下侧空地 -->
    <g v-if="showForce" filter="url(#og-glow)">
      <CourseArrow :from="planet" :to="forceTo" stroke="#f87171" :stroke-width="3.4" label="F" :label-dx="14" :label-dy="22" />
      <g v-if="mutual">
        <CourseArrow :from="SUN" :to="reactionTo" stroke="#f87171" :stroke-width="3.4" label="F′" :label-dx="-16" :label-dy="18" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.og-svg {
  display: block;
  width: 100%;
  height: auto;
}

.og-orbit {
  animation: og-dash 9s linear infinite;
}

.og-flow {
  animation: og-flow 5.6s linear infinite;
}

.og-planet-halo {
  animation: og-breathe 3.4s ease-in-out infinite;
}

@keyframes og-dash {
  to {
    stroke-dashoffset: -36;
  }
}

@keyframes og-flow {
  to {
    stroke-dashoffset: -100;
  }
}

@keyframes og-breathe {
  0%,
  100% {
    opacity: 0.22;
  }

  50% {
    opacity: 0.48;
  }
}

@media (prefers-reduced-motion: reduce) {
  .og-orbit,
  .og-flow,
  .og-planet-halo {
    animation: none;
  }
}
</style>
