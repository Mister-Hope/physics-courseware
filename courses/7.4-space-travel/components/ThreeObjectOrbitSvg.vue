<script setup lang="ts">
// 第 16 页：近地卫星、地球同步卫星与赤道上的物体（同一剖面示意，不按比例）。
const O = { x: 220, y: 162 };
const R_NEAR = 58;
const R_SYNC = 143;
const NEAR = { x: O.x, y: O.y - R_NEAR };
const SYNC = { x: O.x + R_SYNC, y: O.y };
const SURFACE = { x: O.x, y: O.y + 36 };
</script>

<template>
  <svg viewBox="0 0 460 320" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="近地卫星、同步卫星与赤道上的物体绕地心运动的示意图">
    <defs>
      <radialGradient id="too-bg" cx="0.48" cy="0.5" r="0.72">
        <stop offset="0" stop-color="#122445" />
        <stop offset="0.56" stop-color="#0a1430" />
        <stop offset="1" stop-color="#060b18" />
      </radialGradient>
      <linearGradient id="too-rim" gradientUnits="userSpaceOnUse" x1="1" y1="1" x2="459" y2="319">
        <stop stop-color="#60a5fa" stop-opacity="0.46" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.3" />
      </linearGradient>
      <radialGradient id="too-aura" cx="0.48" cy="0.5" r="0.52">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="0.56" stop-color="#3b82f6" stop-opacity="0.07" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="too-gold" cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fff7ed" />
        <stop offset="0.3" stop-color="#fde68a" />
        <stop offset="1" stop-color="#d97706" stop-opacity="0.82" />
      </radialGradient>
      <radialGradient id="too-blue" cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#f0f9ff" />
        <stop offset="0.3" stop-color="#7dd3fc" />
        <stop offset="1" stop-color="#2563eb" stop-opacity="0.78" />
      </radialGradient>
      <linearGradient id="too-orbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#bae6fd" />
        <stop offset="1" stop-color="#3b82f6" />
      </linearGradient>
      <linearGradient id="too-gold-orbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <filter id="too-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
    <rect x="1" y="1" width="458" height="318" rx="24" fill="url(#too-bg)" />
    <rect x="1" y="1" width="458" height="318" rx="24" fill="none" stroke="url(#too-rim)" stroke-width="1.5" />
    <g fill="#cbd5e1">
      <circle class="too-star" cx="46" cy="48" r="1.4" opacity="0.5" />
      <circle class="too-star too-tw2" cx="406" cy="52" r="1.5" opacity="0.48" />
      <circle class="too-star too-tw3" cx="56" cy="270" r="1.2" opacity="0.4" />
      <circle class="too-star too-tw2" cx="400" cy="272" r="1.3" opacity="0.42" />
      <circle class="too-star too-tw3" cx="316" cy="40" r="1.1" opacity="0.36" />
      <circle class="too-star too-tw2" cx="126" cy="292" r="1.1" opacity="0.34" />
      <circle class="too-star" cx="430" cy="152" r="1.1" opacity="0.38" />
      <circle class="too-star too-tw3" cx="64" cy="132" r="1.1" opacity="0.32" />
    </g>
    <circle :cx="O.x" :cy="O.y" :r="R_SYNC + 16" fill="url(#too-aura)" />
    <circle :cx="O.x" :cy="O.y" :r="R_SYNC" fill="none" stroke="#e2a846" stroke-width="7" opacity="0.2" filter="url(#too-glow)" />
    <circle
      class="too-sync"
      :cx="O.x"
      :cy="O.y"
      :r="R_SYNC"
      fill="none"
      stroke="url(#too-gold-orbit)"
      stroke-width="1.9"
      stroke-dasharray="3 8"
      stroke-linecap="round"
      opacity="0.82"
    />
    <circle :cx="O.x" :cy="O.y" :r="R_NEAR" fill="none" stroke="#60a5fa" stroke-width="8" opacity="0.3" filter="url(#too-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R_NEAR" fill="none" stroke="url(#too-orbit)" stroke-width="2.4" />
    <circle
      class="too-spark"
      :cx="O.x"
      :cy="O.y"
      :r="R_NEAR"
      fill="none"
      stroke="#e0f2fe"
      stroke-width="1.5"
      stroke-dasharray="14 110"
      stroke-linecap="round"
      opacity="0.85"
    />
    <circle :cx="O.x" :cy="O.y" :r="43" fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.25" />
    <CelestialEarth :x="O.x" :y="O.y" :r="36" :show-label="false" />
    <line :x1="O.x" :y1="O.y" :x2="NEAR.x" :y2="NEAR.y" stroke="#93c5fd" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.68" />
    <line :x1="O.x" :y1="O.y" :x2="SYNC.x" :y2="SYNC.y" stroke="#fde68a" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.6" />
    <g :transform="`translate(${NEAR.x} ${NEAR.y})`">
      <circle r="22" fill="#60a5fa" opacity="0.3" filter="url(#too-glow)" />
      <circle class="too-halo" r="15" fill="none" stroke="#7dd3fc" stroke-width="1.3" opacity="0.65" stroke-dasharray="3 4" />
      <rect x="-19" y="-4.2" width="11" height="8.4" rx="1.6" fill="url(#too-blue)" stroke="#bae6fd" stroke-width="0.8" />
      <rect x="8" y="-4.2" width="11" height="8.4" rx="1.6" fill="url(#too-blue)" stroke="#bae6fd" stroke-width="0.8" />
      <line x1="-8" y1="-2" x2="-6" y2="-2" stroke="#cbd5e1" stroke-width="1.4" />
      <line x1="-8" y1="2" x2="-6" y2="2" stroke="#94a3b8" stroke-width="1.1" />
      <line x1="6" y1="0" x2="8" y2="0" stroke="#cbd5e1" stroke-width="1.4" />
      <rect x="-6.5" y="-6" width="13" height="12" rx="2.6" fill="url(#too-gold)" stroke="#fde68a" stroke-width="1" />
      <circle r="2" fill="#0f172a" opacity="0.7" />
      <circle cx="-0.6" cy="-0.7" r="0.85" fill="#f8fafc" opacity="0.82" />
    </g>
    <text
      :x="NEAR.x + 12"
      :y="NEAR.y - 7"
      font-family="KaTeX_Main"
      font-size="16"
      font-weight="700"
      fill="#93c5fd"
      text-anchor="start"
      stroke="#0a1430"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      近地卫星
    </text>
    <g :transform="`translate(${SYNC.x} ${SYNC.y})`">
      <circle r="22" fill="#e2a846" opacity="0.28" filter="url(#too-glow)" />
      <circle class="too-halo too-delay" r="15" fill="none" stroke="#fde68a" stroke-width="1.3" opacity="0.62" stroke-dasharray="3 4" />
      <rect x="-21" y="-4" width="12" height="8" rx="1.6" fill="url(#too-blue)" stroke="#bae6fd" stroke-width="0.8" />
      <rect x="9" y="-4" width="12" height="8" rx="1.6" fill="url(#too-blue)" stroke="#bae6fd" stroke-width="0.8" />
      <line x1="-9" y1="-1.8" x2="-7" y2="-1.8" stroke="#cbd5e1" stroke-width="1.4" />
      <line x1="-9" y1="1.8" x2="-7" y2="1.8" stroke="#94a3b8" stroke-width="1.1" />
      <line x1="7" y1="0" x2="9" y2="0" stroke="#cbd5e1" stroke-width="1.4" />
      <rect x="-7" y="-6.6" width="14" height="13.2" rx="2.8" fill="url(#too-gold)" stroke="#fde68a" stroke-width="1" />
      <circle r="2.2" fill="#0f172a" opacity="0.7" />
      <circle cx="-0.7" cy="-0.8" r="0.9" fill="#f8fafc" opacity="0.82" />
    </g>
    <text
      :x="SYNC.x - 10"
      :y="SYNC.y - 22"
      font-family="KaTeX_Main"
      font-size="16"
      font-weight="600"
      fill="#fde68a"
      text-anchor="middle"
      stroke="#0a1430"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      同步卫星
    </text>
    <circle class="too-equator-ping" :cx="SURFACE.x" :cy="SURFACE.y" r="13" fill="none" stroke="#fbbf24" stroke-width="1.3" opacity="0.65" />
    <circle :cx="SURFACE.x" :cy="SURFACE.y" r="13" fill="#e2a846" opacity="0.36" filter="url(#too-glow)" />
    <rect :x="SURFACE.x - 5.5" :y="SURFACE.y - 7" width="11" height="14" rx="2.6" fill="url(#too-gold)" stroke="#fde68a" stroke-width="1" />
    <circle :cx="SURFACE.x" :cy="SURFACE.y - 0.5" r="2" fill="#0f172a" opacity="0.66" />
    <circle :cx="SURFACE.x - 0.6" :cy="SURFACE.y - 1.2" r="0.8" fill="#f8fafc" opacity="0.8" />
    <text
      :x="O.x"
      :y="SURFACE.y + 40"
      font-family="KaTeX_Main"
      font-size="16"
      font-weight="700"
      fill="#fcd34d"
      text-anchor="middle"
      stroke="#0a1430"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      赤道物体
    </text>
  </svg>
</template>

<style scoped>
.too-star {
  animation: too-twinkle 3.8s ease-in-out infinite;
}

.too-tw2 {
  animation-delay: -1.3s;
}

.too-tw3 {
  animation-delay: -2.5s;
}

.too-sync {
  animation: too-flow-sync 5s linear infinite;
}

.too-spark {
  animation: too-flow-near 3s linear infinite;
}

.too-halo {
  transform-origin: center;
  transform-box: fill-box;
  animation: too-pulse 2.7s ease-in-out infinite;
}

.too-delay {
  animation-delay: -1.35s;
}

.too-equator-ping {
  transform-origin: center;
  transform-box: fill-box;
  animation: too-ring 2.1s ease-out infinite;
}

@keyframes too-twinkle {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.7;
  }
}

@keyframes too-flow-sync {
  to {
    stroke-dashoffset: -22;
  }
}

@keyframes too-flow-near {
  to {
    stroke-dashoffset: -124;
  }
}

@keyframes too-pulse {
  0%,
  100% {
    opacity: 0.4;
    transform: scale(0.88);
  }

  50% {
    opacity: 0.82;
    transform: scale(1.12);
  }
}

@keyframes too-ring {
  0% {
    opacity: 0.72;
    transform: scale(0.75);
  }

  100% {
    opacity: 0;
    transform: scale(1.55);
  }
}

@media (prefers-reduced-motion: reduce) {
  .too-star,
  .too-sync,
  .too-spark,
  .too-halo,
  .too-equator-ping {
    animation: none;
  }
}
</style>
