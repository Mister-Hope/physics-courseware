<script setup lang="ts">
/**
 * 练习四（绕月探测器 · 圆轨道与椭圆轨道）：月球（半径 R）在左侧焦点上，内圈是甲的圆形轨道（半径 R + R/2 = 1.5R），外圈是乙的椭圆轨道（近月点 A 与圆轨道相切，远月点 B 与 A 相距 6R）。
 * 由 AB = 6R 得乙的半长轴 a = 3R；点开解析后补上 r甲 = 1.5R 与 a乙 = 3R 的标注。
 */
const { showAnalysis = false } = defineProps<{ showAnalysis?: boolean }>();

/** 月球的半径 R（用户单位）与月心位置（也是椭圆轨道的一个焦点） */
const R = 22;
const MOON = { x: 132, y: 128 };
/** 甲的圆轨道半径 r甲 = R + R/2 = 1.5R */
const R_CIRCLE = 1.5 * R;
/** 乙的椭圆：近月点 A 与圆轨道相切 ⇒ 焦距 c = r甲 = 1.5R，半长轴 a = AB/2 = 3R */
const A_SEMI = 3 * R;
const C_FOCAL = 1.5 * R;
const B_SEMI = Math.sqrt(A_SEMI ** 2 - C_FOCAL ** 2);
const ELLIPSE_CENTER = { x: MOON.x + C_FOCAL, y: MOON.y };
const A_POINT = { x: MOON.x - R_CIRCLE, y: MOON.y };
const B_POINT = { x: ELLIPSE_CENTER.x + A_SEMI, y: MOON.y };
const DIM_Y = MOON.y + 86;
const aria = "月球在左侧，内圈是甲的圆形轨道（半径 1.5R），外圈是乙的椭圆轨道，两轨道在左侧近月点 A 相切，远月点 B 与 A 相距 6R。";
</script>

<template>
  <svg viewBox="35 30 280 230" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="aria" class="mo-svg">
    <defs>
      <radialGradient id="mo-field" cx="38%" cy="48%" r="62%">
        <stop offset="0" stop-color="#cbd5e1" stop-opacity="0.14" />
        <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.06" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.01" />
      </radialGradient>
      <linearGradient id="mo-gold" gradientUnits="userSpaceOnUse" x1="90" y1="60" x2="240" y2="190">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="mo-blue" gradientUnits="userSpaceOnUse" x1="95" y1="90" x2="170" y2="170">
        <stop offset="0" stop-color="#bae6fd" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </linearGradient>
      <radialGradient id="mo-node" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#f0f9ff" />
        <stop offset="0.5" stop-color="#7dd3fc" />
        <stop offset="1" stop-color="#0284c7" />
      </radialGradient>
      <radialGradient id="mo-moonhalo" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#e2e8f0" stop-opacity="0.38" />
        <stop offset="0.6" stop-color="#cbd5e1" stop-opacity="0.15" />
        <stop offset="1" stop-color="#cbd5e1" stop-opacity="0" />
      </radialGradient>
      <filter id="mo-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="mo-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4.4" />
      </filter>
    </defs>

    <!-- 轨道区域柔光与星点 -->
    <ellipse :cx="ELLIPSE_CENTER.x" :cy="ELLIPSE_CENTER.y" :rx="A_SEMI" :ry="B_SEMI" fill="url(#mo-field)" />
    <g fill="#e2e8f0">
      <circle cx="52" cy="48" r="1.3" opacity="0.5" />
      <circle cx="298" cy="52" r="1.2" opacity="0.44" />
      <circle cx="294" cy="246" r="1.4" opacity="0.36" />
      <circle cx="56" cy="244" r="1.1" opacity="0.36" />
      <circle cx="246" cy="44" r="1" opacity="0.36" />
      <circle cx="278" cy="176" r="1" opacity="0.32" />
    </g>

    <!-- 乙的椭圆轨道（金） -->
    <ellipse
      :cx="ELLIPSE_CENTER.x"
      :cy="ELLIPSE_CENTER.y"
      :rx="A_SEMI"
      :ry="B_SEMI"
      fill="none"
      stroke="#e2a846"
      stroke-width="7"
      opacity="0.16"
      filter="url(#mo-soft)"
    />
    <ellipse
      :cx="ELLIPSE_CENTER.x"
      :cy="ELLIPSE_CENTER.y"
      :rx="A_SEMI"
      :ry="B_SEMI"
      fill="none"
      stroke="url(#mo-gold)"
      stroke-width="2.9"
      class="mo-orbit"
    />
    <ellipse
      :cx="ELLIPSE_CENTER.x"
      :cy="ELLIPSE_CENTER.y"
      :rx="A_SEMI"
      :ry="B_SEMI"
      fill="none"
      stroke="#fef3c7"
      stroke-width="2.2"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="4 96"
      opacity="0.9"
      class="mo-drift-gold"
    />

    <!-- 甲的圆轨道（蓝） -->
    <circle :cx="MOON.x" :cy="MOON.y" :r="R_CIRCLE" fill="none" stroke="#60a5fa" stroke-width="6.4" opacity="0.16" filter="url(#mo-soft)" />
    <circle :cx="MOON.x" :cy="MOON.y" :r="R_CIRCLE" fill="none" stroke="url(#mo-blue)" stroke-width="2.7" class="mo-orbit" />
    <circle
      :cx="MOON.x"
      :cy="MOON.y"
      :r="R_CIRCLE"
      fill="none"
      stroke="#e0f2fe"
      stroke-width="2.2"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="4 96"
      opacity="0.92"
      class="mo-drift-blue"
    />

    <!-- 月球：柔光包裹，保留共享月面细节 -->
    <circle :cx="MOON.x" :cy="MOON.y" r="38" fill="url(#mo-moonhalo)" class="mo-breathe" />
    <CelestialMoon :x="MOON.x" :y="MOON.y" :r="R" />

    <!-- A、B 两个轨道切点/端点 -->
    <circle :cx="A_POINT.x" :cy="A_POINT.y" r="11" fill="#7dd3fc" opacity="0.45" filter="url(#mo-soft)" />
    <circle :cx="B_POINT.x" :cy="B_POINT.y" r="11" fill="#7dd3fc" opacity="0.45" filter="url(#mo-soft)" />
    <circle :cx="A_POINT.x" :cy="A_POINT.y" r="5.4" fill="url(#mo-node)" stroke="#f0f9ff" stroke-width="1" />
    <circle :cx="B_POINT.x" :cy="B_POINT.y" r="5.4" fill="url(#mo-node)" stroke="#f0f9ff" stroke-width="1" />
    <text :x="A_POINT.x - 10" :y="A_POINT.y + 6" text-anchor="end" font-size="18" font-weight="600" fill="#bae6fd" class="mo-halo">A</text>
    <text :x="B_POINT.x + 10" :y="B_POINT.y + 6" font-size="18" font-weight="600" fill="#bae6fd" class="mo-halo">B</text>

    <!-- 两条轨道名称 -->
    <text :x="MOON.x" :y="MOON.y - R_CIRCLE - 11" text-anchor="middle" font-size="17.5" font-weight="600" fill="#93c5fd" class="mo-halo">甲（圆）</text>
    <text :x="ELLIPSE_CENTER.x" :y="MOON.y - B_SEMI - 11" text-anchor="middle" font-size="17.5" font-weight="600" fill="#fbbf24" class="mo-halo">乙（椭圆）</text>

    <!-- AB = 6R 尺寸线 -->
    <CourseArrow :from="{ x: (A_POINT.x + B_POINT.x) / 2, y: DIM_Y }" :to="{ x: A_POINT.x, y: DIM_Y }" stroke="#94a3b8" :stroke-width="1.8" />
    <CourseArrow :from="{ x: (A_POINT.x + B_POINT.x) / 2, y: DIM_Y }" :to="{ x: B_POINT.x, y: DIM_Y }" stroke="#94a3b8" :stroke-width="1.8" />
    <line :x1="A_POINT.x" :y1="DIM_Y - 4" :x2="A_POINT.x" :y2="DIM_Y + 4" stroke="#94a3b8" stroke-width="1.2" opacity="0.7" />
    <line :x1="B_POINT.x" :y1="DIM_Y - 4" :x2="B_POINT.x" :y2="DIM_Y + 4" stroke="#94a3b8" stroke-width="1.2" opacity="0.7" />
    <text :x="(A_POINT.x + B_POINT.x) / 2" :y="DIM_Y + 22" text-anchor="middle" font-size="16.5" font-weight="600" fill="#cbd5e1" class="mo-halo">
      AB = 6
      <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">R</tspan>
    </text>

    <g v-if="showAnalysis">
      <line :x1="MOON.x" :y1="MOON.y" :x2="A_POINT.x" :y2="A_POINT.y" stroke="#60a5fa" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" />
      <text :x="MOON.x - 50" :y="MOON.y + 57" text-anchor="middle" font-size="15.5" font-weight="600" fill="#93c5fd" class="mo-halo">
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">r</tspan>甲 = 1.5
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">R</tspan>
      </text>
      <text :x="(A_POINT.x + B_POINT.x) / 2" :y="DIM_Y - 10" text-anchor="middle" font-size="15.5" font-weight="600" fill="#fbbf24" class="mo-halo">
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">a</tspan>乙 = 3
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">R</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.mo-svg {
  display: block;
  width: 100%;
  max-width: 430px;
  height: auto;
  margin: 0 auto;
}

/* 图内小字压在轨道上时加描边光晕 */
.mo-halo {
  paint-order: stroke;
  stroke: #0b1224;
  stroke-width: 3.6px;
  stroke-linejoin: round;
}

.mo-breathe {
  animation: moBreathe 4.2s ease-in-out infinite;
}

.mo-drift-gold {
  animation: moDrift 5.6s linear infinite;
}

.mo-drift-blue {
  animation: moDrift 4.4s linear infinite;
}

@keyframes moBreathe {
  0%,
  100% {
    opacity: 0.78;
  }

  50% {
    opacity: 1;
  }
}

@keyframes moDrift {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -100;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mo-breathe,
  .mo-drift-gold,
  .mo-drift-blue {
    animation: none;
  }
}
</style>
