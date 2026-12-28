<script setup lang="ts">
/** 第 10 页：用开普勒第二定律推近日点、远日点速度比 R₁V₁ = R₂V₂——画椭圆轨道、太阳在右焦点，近日点 P 速度大（箭头长）、远日点 A 速度小（箭头短）。 */
const C = { x: 205, y: 150 };
const A = 128;
const ECC = 0.66;
const B = A * Math.sqrt(1 - ECC * ECC);
const FC = A * ECC;
/** 太阳位于右焦点 */
const SUN = { x: C.x + FC, y: C.y };
/** 近日点 P（右顶点）与远日点 A（左顶点） */
const PERI = { x: C.x + A, y: C.y };
const APHE = { x: C.x - A, y: C.y };
/** 速度箭头长度：与速度大小成正比，近日点明显更长 */
const V_PERI_LEN = 56;
const V_APHE_LEN = 26;
const aria = "开普勒第二定律：近日点 P 的速度大、远日点 A 的速度小，满足 R₁V₁ = R₂V₂。";
</script>

<template>
  <svg viewBox="0 0 440 300" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="aria">
    <defs>
      <radialGradient id="ps-fill" cx="60%" cy="50%" r="68%">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.18" />
        <stop offset="0.55" stop-color="#e2a846" stop-opacity="0.06" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.01" />
      </radialGradient>
      <linearGradient id="ps-gold" gradientUnits="userSpaceOnUse" x1="77" y1="54" x2="333" y2="246">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="ps-comet" gradientUnits="userSpaceOnUse" x1="77" y1="150" x2="333" y2="150">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0" />
        <stop offset="0.5" stop-color="#e0f2fe" />
        <stop offset="1" stop-color="#93c5fd" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="ps-planet" cx="34%" cy="30%" r="75%">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <filter id="ps-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="ps-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>

    <!-- 星尘背景 -->
    <g fill="#e2e8f0">
      <circle cx="44" cy="46" r="1.4" opacity="0.45" />
      <circle cx="392" cy="60" r="1.2" opacity="0.4" />
      <circle cx="404" cy="232" r="1.5" opacity="0.32" />
      <circle cx="58" cy="258" r="1.2" opacity="0.3" />
      <circle cx="350" cy="274" r="1" opacity="0.4" />
      <circle cx="180" cy="36" r="1" opacity="0.35" />
    </g>

    <!-- 椭圆轨道：柔光底、渐变主线、沿轨道流动的微光 -->
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="url(#ps-fill)" />
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="none" stroke="#e2a846" stroke-width="9" opacity="0.2" filter="url(#ps-soft)" />
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="none" stroke="url(#ps-gold)" stroke-width="3.2" stroke-linecap="round" />
    <ellipse
      :cx="C.x"
      :cy="C.y"
      :rx="A"
      :ry="B"
      fill="none"
      stroke="url(#ps-comet)"
      stroke-width="3.2"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="6 94"
      class="ps-flow"
    />

    <!-- 长轴连线（太阳—近日点—远日点共线） -->
    <line :x1="APHE.x" :y1="C.y" :x2="PERI.x" :y2="C.y" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 6" opacity="0.55" />

    <!-- 太阳与行星 -->
    <CelestialSun :x="SUN.x" :y="SUN.y" :r="20" label="" />
    <circle :cx="PERI.x" :cy="PERI.y" r="12" fill="#60a5fa" opacity="0.4" filter="url(#ps-soft)" />
    <circle :cx="PERI.x" :cy="PERI.y" r="7" fill="url(#ps-planet)" />
    <circle :cx="APHE.x" :cy="APHE.y" r="10" fill="#60a5fa" opacity="0.35" filter="url(#ps-soft)" />
    <circle :cx="APHE.x" :cy="APHE.y" r="6.4" fill="url(#ps-planet)" />

    <!-- 速度箭头：近日点更长更亮 -->
    <g filter="url(#ps-glow)">
      <CourseArrow :from="{ x: PERI.x, y: PERI.y + 6 }" :to="{ x: PERI.x, y: PERI.y + V_PERI_LEN + 6 }" stroke="#60a5fa" :stroke-width="3" />
      <CourseArrow :from="{ x: APHE.x, y: APHE.y - 6 }" :to="{ x: APHE.x, y: APHE.y - V_APHE_LEN - 6 }" stroke="#93c5fd" :stroke-width="2.2" />
    </g>

    <!-- 标注 -->
    <text :x="SUN.x - 6" :y="SUN.y + 58" text-anchor="end" font-size="16" font-weight="600" fill="#fbbf24" class="ps-halo">太阳</text>
    <text :x="PERI.x + 4" :y="PERI.y + 4" font-size="15.5" font-weight="600" fill="#e0f2fe" class="ps-halo">P</text>
    <text :x="APHE.x - 10" :y="APHE.y + 4" text-anchor="end" font-size="15.5" font-weight="600" fill="#e0f2fe" class="ps-halo">A</text>
    <text :x="PERI.x + 6" :y="PERI.y + 26" font-size="17" fill="#fbbf24" class="ps-halo">
      <tspan font-family="KaTeX_Math" font-style="italic" font-weight="600">R</tspan
      ><tspan font-family="KaTeX_Math" font-style="italic" font-size="12" dy="4">1</tspan><tspan dy="-4" dx="2" fill="#94a3b8" font-size="14">近日点</tspan>
    </text>
    <text :x="APHE.x - 6" :y="APHE.y + 26" text-anchor="end" font-size="17" fill="#fbbf24" class="ps-halo">
      <tspan font-family="KaTeX_Math" font-style="italic" font-weight="600">R</tspan
      ><tspan font-family="KaTeX_Math" font-style="italic" font-size="12" dy="4">2</tspan><tspan dy="-4" dx="4" fill="#94a3b8" font-size="14">远日点</tspan>
    </text>
    <text
      :x="PERI.x - 12"
      :y="PERI.y + 76"
      text-anchor="end"
      font-size="19"
      font-family="KaTeX_Math"
      font-style="italic"
      font-weight="600"
      fill="#93c5fd"
      class="ps-halo"
    >
      V<tspan font-size="13" dy="4">1</tspan>
    </text>
    <text
      :x="APHE.x + 12"
      :y="APHE.y - 62"
      text-anchor="start"
      font-size="19"
      font-family="KaTeX_Math"
      font-style="italic"
      font-weight="600"
      fill="#93c5fd"
      class="ps-halo"
    >
      V<tspan font-size="13" dy="4">2</tspan>
    </text>
  </svg>
</template>

<style scoped>
.ps-halo {
  paint-order: stroke;
  stroke: #0f1425;
  stroke-linejoin: round;
  stroke-width: 3.4px;
}

.ps-flow {
  animation: ps-flow 5.2s linear infinite;
}

@keyframes ps-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -100;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ps-flow {
    opacity: 0.55;
    animation: none;
  }
}
</style>
