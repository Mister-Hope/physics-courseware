<script setup lang="ts">
/** 第 12 页：把“行星的轨道与圆有多接近”并排比出来。左：离心率夸张到 0.6 的椭圆（看得出太阳在焦点、轨道是扁的）；右：地球轨道的真实比例 e = 0.0167，实线是轨道、虚线是同样半长轴的圆——两条曲线几乎完全重合，这就是“按圆轨道处理”的依据。 */
/** 两个面板各自的中心与半长轴/半径 */
const LEFT = { x: 200, y: 138 };
const RIGHT = { x: 660, y: 138 };
const A = 120;
const LEFT_ECC = 0.6;
const RIGHT_ECC = 0.0167;
/** 夸张椭圆的半短轴与太阳所在焦点 */
const LEFT_B = A * Math.sqrt(1 - LEFT_ECC * LEFT_ECC);
const RIGHT_B = A * Math.sqrt(1 - RIGHT_ECC * RIGHT_ECC);
const LEFT_SUN = { x: LEFT.x + A * LEFT_ECC, y: LEFT.y };
const RIGHT_SUN = { x: RIGHT.x + A * RIGHT_ECC, y: RIGHT.y };
/** 两颗行星都画在参数角 140° 处 */
const ANG = (140 * Math.PI) / 180;
const LEFT_PLANET = { x: LEFT.x + A * Math.cos(ANG), y: LEFT.y + LEFT_B * Math.sin(ANG) };
const RIGHT_PLANET = { x: RIGHT.x + A * Math.cos(ANG), y: RIGHT.y + A * Math.sin(ANG) };
const aria = "左图是离心率 0.6 的夸张椭圆，能看出太阳在一个焦点上；右图是地球轨道的真实比例，轨道与虚线圆几乎重合。";
</script>

<template>
  <svg viewBox="0 0 880 300" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="aria">
    <defs>
      <linearGradient id="onc-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#13203d" stop-opacity="0.92" />
        <stop offset="1" stop-color="#0a1122" stop-opacity="0.92" />
      </linearGradient>
      <linearGradient id="onc-gold" gradientUnits="userSpaceOnUse" x1="70" y1="30" x2="800" y2="250">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <radialGradient id="onc-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.2" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter id="onc-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="onc-soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
    </defs>

    <!-- 两块观测窗面板 -->
    <rect x="32" y="6" width="380" height="270" rx="22" fill="url(#onc-panel)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <rect x="468" y="6" width="380" height="270" rx="22" fill="url(#onc-panel)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <ellipse cx="200" cy="138" rx="150" ry="120" fill="url(#onc-halo)" opacity="0.55" />
    <ellipse cx="660" cy="138" rx="150" ry="120" fill="url(#onc-halo)" opacity="0.38" />
    <line x1="440" y1="30" x2="440" y2="252" stroke="#94a3b8" stroke-width="1" opacity="0.2" />

    <!-- 面板里的星点，别太抢眼 -->
    <g fill="#e2e8f0">
      <circle cx="58" cy="36" r="1.2" opacity="0.42" />
      <circle cx="376" cy="42" r="1.4" opacity="0.34" />
      <circle cx="386" cy="232" r="1.1" opacity="0.3" />
      <circle cx="62" cy="246" r="1" opacity="0.3" />
      <circle cx="492" cy="34" r="1.1" opacity="0.38" />
      <circle cx="826" cy="46" r="1.3" opacity="0.32" />
      <circle cx="818" cy="228" r="1.1" opacity="0.3" />
      <circle cx="502" cy="240" r="1" opacity="0.32" />
    </g>

    <!-- 左：夸张椭圆 -->
    <g filter="url(#onc-glow)" class="onc-orbit">
      <ellipse :cx="LEFT.x" :cy="LEFT.y" :rx="A" :ry="LEFT_B" fill="none" stroke="url(#onc-gold)" stroke-width="3.2" />
      <path :d="`M ${LEFT.x - A} ${LEFT.y} A ${A} ${LEFT_B} 0 0 1 ${LEFT.x + A} ${LEFT.y}`" fill="none" stroke="#fde68a" stroke-width="0.9" opacity="0.28" />
      <path :d="`M ${LEFT.x + A} ${LEFT.y} A ${A} ${LEFT_B} 0 0 1 ${LEFT.x - A} ${LEFT.y}`" fill="none" stroke="#b45309" stroke-width="0.9" opacity="0.34" />
    </g>
    <circle :cx="LEFT_PLANET.x" :cy="LEFT_PLANET.y" r="16" fill="#60a5fa" opacity="0.45" filter="url(#onc-soft)" />
    <CelestialSun :x="LEFT_SUN.x" :y="LEFT_SUN.y" :r="20" />
    <CelestialPlanet :x="LEFT_PLANET.x" :y="LEFT_PLANET.y" :r="9" variant="blue" />

    <!-- 右：真实地球轨道 + 等半长轴虚线圆 -->
    <g filter="url(#onc-glow)" class="onc-orbit">
      <ellipse :cx="RIGHT.x" :cy="RIGHT.y" :rx="A" :ry="RIGHT_B" fill="none" stroke="url(#onc-gold)" stroke-width="3.2" />
    </g>
    <circle
      :cx="RIGHT.x"
      :cy="RIGHT.y"
      :r="A"
      fill="none"
      stroke="#93c5fd"
      stroke-width="2"
      stroke-dasharray="2 7"
      stroke-linecap="round"
      opacity="0.88"
      class="onc-dotted"
    />
    <circle :cx="RIGHT_PLANET.x" :cy="RIGHT_PLANET.y" r="16" fill="#60a5fa" opacity="0.45" filter="url(#onc-soft)" />
    <CelestialSun :x="RIGHT_SUN.x" :y="RIGHT_SUN.y" :r="20" />
    <CelestialPlanet :x="RIGHT_PLANET.x" :y="RIGHT_PLANET.y" :r="9" variant="blue" />

    <!-- 图例胶囊 -->
    <rect x="468" y="24" width="92" height="52" rx="12" fill="#0b1224" fill-opacity="0.72" stroke="#ffffff" stroke-opacity="0.08" />
    <line x1="478" y1="38" x2="508" y2="38" stroke="#93c5fd" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 5" />
    <text x="516" y="43" font-size="15" fill="#cbd5e1">圆</text>
    <line x1="478" y1="62" x2="508" y2="62" stroke="#e2a846" stroke-width="2.8" stroke-linecap="round" />
    <text x="516" y="67" font-size="15" fill="#cbd5e1">轨道</text>

    <!-- 底部图注 -->
    <text :x="LEFT.x" y="295" text-anchor="middle" font-size="16" fill="#cbd5e1">
      夸张的椭圆：
      <tspan font-family="KaTeX_Math" font-style="italic" fill="#fde68a">e</tspan>
      = 0.6
    </text>
    <text :x="RIGHT.x" y="295" text-anchor="middle" font-size="16" fill="#cbd5e1">
      地球轨道：
      <tspan font-family="KaTeX_Math" font-style="italic" fill="#fde68a">e</tspan>
      = 0.0167，与虚线圆几乎重合
    </text>
  </svg>
</template>

<style scoped>
.onc-orbit {
  animation: onc-glow 4.2s ease-in-out infinite;
}

.onc-dotted {
  animation: onc-dash 6s linear infinite;
}

@keyframes onc-glow {
  0%,
  100% {
    stroke-opacity: 0.88;
  }

  50% {
    stroke-opacity: 1;
  }
}

@keyframes onc-dash {
  to {
    stroke-dashoffset: -36;
  }
}

@media (prefers-reduced-motion: reduce) {
  .onc-orbit,
  .onc-dotted {
    animation: none;
  }
}
</style>
