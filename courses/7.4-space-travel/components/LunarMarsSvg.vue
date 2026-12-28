<script setup lang="ts">
/** 探月与深空探测（7.4）：地球在右侧，两条虚线航迹分别指向左上的月球与左下的火星 ——嫦娥四号实现月球背面软着陆、嫦娥五号带回月球样品，天问一号把祝融号火星车送上火星。 天体不用手画，直接用共享的 CelestialEarth / CelestialMoon / CelestialPlanet。 */
const MOON = { x: 128, y: 84, r: 50 };
const MARS = { x: 250, y: 248, r: 44 };
const EARTH = { x: 392, y: 192, r: 28 };

/** 地球 → 月球、地球 → 火星的虚线航迹（从两个球体的边缘出发） */
const TO_MOON = "M 366 181 C 300 100 240 78 174 103";
const TO_MARS = "M 366 202 C 335 240 320 240 291 232";

const STARS = [
  { x: 30, y: 30, r: 1.6 },
  { x: 74, y: 14, r: 1.2 },
  { x: 214, y: 36, r: 1.4 },
  { x: 330, y: 78, r: 1.3 },
  { x: 434, y: 52, r: 1.5 },
  { x: 40, y: 232, r: 1.3 },
  { x: 140, y: 300, r: 1.4 },
  { x: 430, y: 320, r: 1.2 },
];
</script>

<template>
  <svg viewBox="0 0 460 360" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="从地球出发的探月与探火航迹：月球与火星">
    <defs>
      <radialGradient id="lm-bg" cx="0.5" cy="0.44" r="0.74">
        <stop offset="0" stop-color="#13264d" />
        <stop offset="0.55" stop-color="#0b1631" />
        <stop offset="1" stop-color="#060b18" />
      </radialGradient>
      <linearGradient id="lm-rim" gradientUnits="userSpaceOnUse" x1="1" y1="1" x2="459" y2="359">
        <stop stop-color="#60a5fa" stop-opacity="0.46" />
        <stop offset="0.5" stop-color="#334155" stop-opacity="0.18" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.34" />
      </linearGradient>
      <linearGradient id="lm-moon-track" gradientUnits="userSpaceOnUse" x1="366" y1="181" x2="174" y2="103">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.4" />
        <stop offset="0.46" stop-color="#bae6fd" />
        <stop offset="1" stop-color="#fde68a" />
      </linearGradient>
      <linearGradient id="lm-mars-track" gradientUnits="userSpaceOnUse" x1="366" y1="202" x2="291" y2="232">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.4" />
        <stop offset="0.55" stop-color="#fdba74" />
        <stop offset="1" stop-color="#f87171" />
      </linearGradient>
      <radialGradient id="lm-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.28" />
        <stop offset="1" stop-color="#93c5fd" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="lm-halo-mars" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="lm-earth-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="#38bdf8" stop-opacity="0.34" />
        <stop offset="1" stop-color="#38bdf8" stop-opacity="0" />
      </radialGradient>
      <filter id="lm-glow" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
    </defs>
    <rect x="1" y="1" width="458" height="358" rx="24" fill="url(#lm-bg)" />
    <rect x="1" y="1" width="458" height="358" rx="24" fill="none" stroke="url(#lm-rim)" stroke-width="1.5" />
    <path d="M 30 30 L 74 14 L 136 30 M 214 36 L 276 28 L 330 78 M 362 40 L 434 52" fill="none" stroke="#93c5fd" stroke-width="0.7" opacity="0.16" />
    <g fill="#cbd5e1">
      <circle v-for="star in STARS" :key="`${star.x}-${star.y}`" :cx="star.x" :cy="star.y" :r="star.r" opacity="0.55" class="lm-star" />
      <circle class="lm-star lm-tw2" cx="96" cy="172" r="1.1" opacity="0.4" />
      <circle class="lm-star lm-tw3" cx="188" cy="262" r="1.3" opacity="0.44" />
      <circle class="lm-star lm-tw2" cx="312" cy="140" r="1" opacity="0.38" />
      <circle class="lm-star lm-tw3" cx="88" cy="314" r="1.2" opacity="0.4" />
      <circle class="lm-star lm-tw2" cx="360" cy="320" r="1.4" opacity="0.38" />
    </g>
    <g class="lm-ping">
      <circle cx="85" cy="88" r="2.4" fill="#bae6fd" />
      <path d="M 82 97 L 82 106 M 77.5 101.5 L 86.5 101.5" stroke="#93c5fd" stroke-width="1" opacity="0.7" />
    </g>
    <g class="lm-ping lm-delay">
      <circle cx="400" cy="62" r="2" fill="#fef3c7" />
      <path d="M 397.5 69 L 397.5 76 M 394 72.5 L 401 72.5" stroke="#fde68a" stroke-width="0.9" opacity="0.65" />
    </g>
    <circle :cx="MOON.x" :cy="MOON.y" :r="MOON.r + 28" fill="url(#lm-halo)" />
    <circle :cx="MARS.x" :cy="MARS.y" :r="MARS.r + 28" fill="url(#lm-halo-mars)" />
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="EARTH.r + 34" fill="url(#lm-earth-glow)" />
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="EARTH.r + 7" fill="none" stroke="#38bdf8" stroke-width="1.4" opacity="0.32" />
    <path :d="TO_MOON" fill="none" stroke="#60a5fa" stroke-width="6" opacity="0.28" stroke-dasharray="7 6" filter="url(#lm-glow)" />
    <path :d="TO_MOON" fill="none" stroke="url(#lm-moon-track)" stroke-width="2.3" stroke-dasharray="7 6" stroke-linecap="round" class="lm-moon-path" />
    <path :d="TO_MARS" fill="none" stroke="#fb923c" stroke-width="6" opacity="0.26" stroke-dasharray="7 6" filter="url(#lm-glow)" />
    <path :d="TO_MARS" fill="none" stroke="url(#lm-mars-track)" stroke-width="2.3" stroke-dasharray="7 6" stroke-linecap="round" class="lm-mars-path" />
    <g class="lm-orbit-ping">
      <circle cx="341" cy="114" r="6.5" fill="none" stroke="#93c5fd" stroke-width="1.2" opacity="0.7" />
      <circle cx="341" cy="114" r="3.2" fill="#bae6fd" />
    </g>
    <g class="lm-orbit-ping lm-delay">
      <circle cx="333" cy="231" r="6.5" fill="none" stroke="#fdba74" stroke-width="1.2" opacity="0.7" />
      <circle cx="333" cy="231" r="3.2" fill="#fdba74" />
    </g>
    <CelestialMoon :x="MOON.x" :y="MOON.y" :r="MOON.r" label="月球" :label-size="19" />
    <g>
      <rect x="34" y="178" width="188" height="25" rx="12.5" fill="#0b1631" fill-opacity="0.88" stroke="#e2a846" stroke-opacity="0.5" stroke-width="1" />
      <text :x="MOON.x" :y="195.4" text-anchor="middle" font-size="16.5" font-weight="600" font-family="KaTeX_Main" fill="#fde68a">嫦娥四号 · 嫦娥五号</text>
    </g>
    <CelestialPlanet :x="MARS.x" :y="MARS.y" :r="MARS.r" variant="red" label="火星" :label-size="19" />
    <g>
      <rect x="166" y="326" width="168" height="25" rx="12.5" fill="#1b1220" fill-opacity="0.88" stroke="#f87171" stroke-opacity="0.5" stroke-width="1" />
      <text :x="MARS.x" :y="343.4" text-anchor="middle" font-size="16.5" font-weight="600" font-family="KaTeX_Main" fill="#fca5a5">天问一号 · 祝融号</text>
    </g>
    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="EARTH.r" label="地球" :label-size="17" />
  </svg>
</template>

<style scoped>
.lm-star {
  animation: lm-twinkle 3.8s ease-in-out infinite;
}

.lm-tw2 {
  animation-delay: -1.4s;
}

.lm-tw3 {
  animation-delay: -2.5s;
}

.lm-moon-path {
  animation: lm-flow 3.4s linear infinite;
}

.lm-mars-path {
  animation: lm-flow 3.4s linear infinite;
  animation-delay: -1.1s;
}

.lm-orbit-ping {
  transform-origin: center;
  transform-box: fill-box;
  animation: lm-ping 2.2s ease-out infinite;
}

.lm-delay {
  animation-delay: -1.1s;
}

@keyframes lm-twinkle {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.72;
  }
}

@keyframes lm-flow {
  to {
    stroke-dashoffset: -26;
  }
}

@keyframes lm-ping {
  0% {
    opacity: 0.85;
    transform: scale(0.72);
  }

  70%,
  100% {
    opacity: 0.2;
    transform: scale(1.35);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lm-star,
  .lm-moon-path,
  .lm-mars-path,
  .lm-orbit-ping {
    animation: none;
  }
}
</style>
