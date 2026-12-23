<script setup lang="ts">
/** 第 10 页：椭圆的几何量——长轴 2a、短轴 2b、半长轴 a、半短轴 b、焦距 2c（两焦点间距的一半为 c）、以及两个焦点；图中把 a、b、c 都标在图上，配合页面上直接给出的 c² + b² = a²。 */
/** 椭圆中心、半长轴、离心率（画得扁一些，各条线才不挤在一起） */
const C = { x: 205, y: 150 };
const A = 125;
const ECC = 0.6;
const B = A * Math.sqrt(1 - ECC * ECC);
const FC = A * ECC;
/** 两个焦点 */
const F1 = { x: C.x - FC, y: C.y };
const F2 = { x: C.x + FC, y: C.y };
/** 长轴尺寸线（画在长轴上方 26）与短轴尺寸线（画在短轴右侧 22） */
const AXIS_DIM_Y = 38;
const MINOR_DIM_X = 384;
const aria = "椭圆：长轴 2a、短轴 2b、半长轴 a、半短轴 b、焦距 2c，两个焦点关于中心对称。";
</script>

<template>
  <svg viewBox="0 0 440 300" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="aria">
    <defs>
      <radialGradient id="eg-fill" cx="50%" cy="50%" r="62%">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.16" />
        <stop offset="0.65" stop-color="#e2a846" stop-opacity="0.05" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.01" />
      </radialGradient>
      <linearGradient id="eg-gold" gradientUnits="userSpaceOnUse" x1="80" y1="70" x2="330" y2="230">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="eg-blue" gradientUnits="userSpaceOnUse" x1="205" y1="50" x2="205" y2="250">
        <stop offset="0" stop-color="#bae6fd" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </linearGradient>
      <linearGradient id="eg-red" gradientUnits="userSpaceOnUse" x1="170" y1="150" x2="330" y2="150">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="1" stop-color="#f87171" />
      </linearGradient>
      <radialGradient id="eg-focus" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#fff1f2" />
        <stop offset="0.5" stop-color="#f87171" />
        <stop offset="1" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient id="eg-center" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#cbd5e1" />
      </radialGradient>
      <filter id="eg-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="eg-soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>

    <!-- 深空星点，给平面几何图一点空间层次 -->
    <g fill="#e2e8f0">
      <circle cx="44" cy="64" r="1.4" opacity="0.46" />
      <circle cx="404" cy="74" r="1.2" opacity="0.4" />
      <circle cx="54" cy="278" r="1.2" opacity="0.32" />
      <circle cx="42" cy="196" r="1.2" opacity="0.34" />
      <circle cx="112" cy="36" r="1" opacity="0.4" />
      <circle cx="308" cy="38" r="1" opacity="0.36" />
    </g>

    <!-- 椭圆本体：内侧柔光、渐变轨道、流动微光 -->
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="url(#eg-fill)" />
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="none" stroke="#e2a846" stroke-width="8" opacity="0.2" filter="url(#eg-soft)" />
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="none" stroke="url(#eg-gold)" stroke-width="3.2" class="eg-orbit" />

    <!-- 对称轴（细虚线） -->
    <line :x1="C.x - A" :y1="C.y" :x2="C.x + A" :y2="C.y" stroke="url(#eg-blue)" stroke-width="1.2" stroke-dasharray="7 6" opacity="0.5" />
    <line :x1="C.x" :y1="C.y - B" :x2="C.x" :y2="C.y + B" stroke="url(#eg-blue)" stroke-width="1.2" stroke-dasharray="7 6" opacity="0.5" />

    <!-- 尺寸线：2a、2b -->
    <g class="eg-arrows">
      <CourseArrow :from="{ x: C.x, y: AXIS_DIM_Y }" :to="{ x: C.x - A - 4, y: AXIS_DIM_Y }" stroke="url(#eg-gold)" :stroke-width="2.2" />
      <CourseArrow :from="{ x: C.x, y: AXIS_DIM_Y }" :to="{ x: C.x + A + 4, y: AXIS_DIM_Y }" stroke="url(#eg-gold)" :stroke-width="2.2" />
      <CourseArrow :from="{ x: MINOR_DIM_X, y: C.y }" :to="{ x: MINOR_DIM_X, y: C.y - B - 4 }" stroke="url(#eg-blue)" :stroke-width="2.2" />
      <CourseArrow :from="{ x: MINOR_DIM_X, y: C.y }" :to="{ x: MINOR_DIM_X, y: C.y + B + 4 }" stroke="url(#eg-blue)" :stroke-width="2.2" />
    </g>

    <!-- 三条半轴：a、b、c 从中心出发 -->
    <g filter="url(#eg-glow)">
      <line :x1="C.x" :y1="C.y" :x2="C.x - A" :y2="C.y" stroke="url(#eg-gold)" stroke-width="4.4" stroke-linecap="round" />
      <line :x1="C.x" :y1="C.y" :x2="C.x" :y2="C.y - B" stroke="url(#eg-blue)" stroke-width="4.4" stroke-linecap="round" />
      <line :x1="C.x" :y1="C.y" :x2="F2.x" :y2="C.y" stroke="url(#eg-red)" stroke-width="4.4" stroke-linecap="round" class="eg-c" />
    </g>
    <rect :x="C.x" :y="C.y - 13" width="13" height="13" fill="none" stroke="#94a3b8" stroke-width="1.2" opacity="0.6" stroke-linejoin="round" />
    <circle :cx="C.x" :cy="C.y" r="9" fill="#e2e8f0" opacity="0.22" filter="url(#eg-soft)" />
    <circle :cx="C.x" :cy="C.y" r="4" fill="url(#eg-center)" />
    <circle :cx="F1.x" :cy="F1.y" r="11" fill="#f87171" opacity="0.35" filter="url(#eg-soft)" />
    <circle :cx="F2.x" :cy="F2.y" r="11" fill="#f87171" opacity="0.35" filter="url(#eg-soft)" />
    <circle :cx="F1.x" :cy="F1.y" r="6.4" fill="url(#eg-focus)" stroke="#fecaca" stroke-width="1.2" />
    <circle :cx="F2.x" :cy="F2.y" r="6.4" fill="url(#eg-focus)" stroke="#fecaca" stroke-width="1.2" />
    <CourseArrow :from="{ x: C.x, y: C.y + 40 }" :to="{ x: F1.x, y: C.y + 40 }" stroke="url(#eg-red)" :stroke-width="2.2" />
    <CourseArrow :from="{ x: C.x, y: C.y + 40 }" :to="{ x: F2.x, y: C.y + 40 }" stroke="url(#eg-red)" :stroke-width="2.2" />

    <text :x="C.x" :y="AXIS_DIM_Y - 14" text-anchor="middle" font-size="16.5" font-weight="600" fill="#fbbf24" class="eg-halo">
      长轴
      <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400" dx="4">2a</tspan>
    </text>
    <text :x="MINOR_DIM_X" :y="C.y + B + 28" text-anchor="middle" font-size="16.5" font-weight="600" fill="#93c5fd" class="eg-halo">
      短轴
      <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400" dx="4">2b</tspan>
    </text>
    <text :x="C.x - A / 2 + 18" :y="C.y - 13" text-anchor="middle" font-size="20" font-family="KaTeX_Math" font-style="italic" fill="#fde68a" class="eg-halo">
      a
    </text>
    <text :x="C.x + 16" :y="C.y - B / 2 + 5" font-size="20" font-family="KaTeX_Math" font-style="italic" fill="#93c5fd" class="eg-halo">
      b
    </text>
    <text :x="C.x + FC / 2 - 4" :y="C.y - 12" text-anchor="middle" font-size="20" font-family="KaTeX_Math" font-style="italic" fill="#fca5a5" class="eg-halo">
      c
    </text>
    <text :x="C.x" :y="C.y + 66" text-anchor="middle" font-size="15.5" font-weight="600" fill="#fca5a5" class="eg-halo">
      焦距
      <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400" dx="4">2c</tspan>
    </text>
    <text :x="F1.x" :y="F1.y + 23" text-anchor="middle" font-size="15" fill="#fca5a5" class="eg-halo">焦点</text>
    <text :x="F2.x" :y="F2.y + 23" text-anchor="middle" font-size="15" fill="#fca5a5" class="eg-halo">焦点</text>
  </svg>
</template>

<style scoped>
/* 图内小字压在轴线/虚线上时加描边光晕 */
.eg-halo {
  paint-order: stroke;
  stroke: #0f1425;
  stroke-width: 3.4px;
  stroke-linejoin: round;
}

.eg-orbit {
  animation: egOrbitGlow 3.6s ease-in-out infinite;
}

.eg-c {
  animation: egCPulse 2.8s ease-in-out infinite;
}

@keyframes egOrbitGlow {
  0%,
  100% {
    stroke-opacity: 0.86;
  }

  50% {
    stroke-opacity: 1;
  }
}

@keyframes egCPulse {
  0%,
  100% {
    opacity: 0.86;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eg-orbit,
  .eg-c {
    animation: none;
  }
}
</style>
