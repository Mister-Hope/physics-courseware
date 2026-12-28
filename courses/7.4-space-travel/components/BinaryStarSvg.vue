<script setup lang="ts">
// 第 15 页：双星绕共同圆心 O 做同周期圆周运动（示意；m₁ > m₂，所以 r₁ < r₂）。
const O = { x: 224, y: 160 };
const R1 = 51;
const R2 = 153;
const M1 = { x: O.x - R1, y: O.y };
const M2 = { x: O.x + R2, y: O.y };
</script>

<template>
  <svg
    viewBox="0 0 480 310"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="质量较大的 m₁ 与质量较小的 m₂ 绕共同圆心 O 转动，r₁ 小于 r₂"
  >
    <defs>
      <radialGradient id="bs-bg" cx="0.46" cy="0.5" r="0.72">
        <stop offset="0" stop-color="#122347" />
        <stop offset="0.56" stop-color="#0a1530" />
        <stop offset="1" stop-color="#060b18" />
      </radialGradient>
      <linearGradient id="bs-rim" gradientUnits="userSpaceOnUse" x1="1" y1="1" x2="479" y2="309">
        <stop stop-color="#e2a846" stop-opacity="0.42" />
        <stop offset="0.5" stop-color="#334155" stop-opacity="0.18" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.42" />
      </linearGradient>
      <radialGradient id="bs-warm" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#fff7ed" />
        <stop offset="0.24" stop-color="#fde68a" />
        <stop offset="0.6" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" stop-opacity="0.72" />
      </radialGradient>
      <radialGradient id="bs-blue" cx="0.34" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#f0f9ff" />
        <stop offset="0.26" stop-color="#7dd3fc" />
        <stop offset="0.64" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.75" />
      </radialGradient>
      <radialGradient id="bs-core" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="1" stop-color="#94a3b8" />
      </radialGradient>
      <radialGradient id="bs-warm-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.46" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="bs-blue-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.48" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="bs-gold-orbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#f59e0b" />
      </linearGradient>
      <linearGradient id="bs-blue-orbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#bae6fd" />
        <stop offset="1" stop-color="#60a5fa" />
      </linearGradient>
      <filter id="bs-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
    <rect x="1" y="1" width="478" height="308" rx="24" fill="url(#bs-bg)" />
    <rect x="1" y="1" width="478" height="308" rx="24" fill="none" stroke="url(#bs-rim)" stroke-width="1.5" />
    <g fill="#cbd5e1">
      <circle class="bs-star" cx="44" cy="56" r="1.4" opacity="0.48" />
      <circle class="bs-star bs-tw2" cx="422" cy="66" r="1.5" opacity="0.5" />
      <circle class="bs-star bs-tw3" cx="106" cy="268" r="1.2" opacity="0.4" />
      <circle class="bs-star bs-tw2" cx="402" cy="264" r="1.3" opacity="0.42" />
      <circle class="bs-star bs-tw3" cx="330" cy="34" r="1.1" opacity="0.36" />
      <circle class="bs-star bs-tw2" cx="62" cy="164" r="1" opacity="0.34" />
      <circle class="bs-star bs-tw3" cx="450" cy="172" r="1.2" opacity="0.38" />
      <circle class="bs-star" cx="216" cy="286" r="1.1" opacity="0.34" />
      <circle class="bs-star bs-tw2" cx="268" cy="48" r="1.1" opacity="0.36" />
    </g>
    <circle :cx="O.x" :cy="O.y" :r="R2 + 24" fill="none" stroke="#3b82f6" stroke-width="1" opacity="0.12" />
    <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="#60a5fa" stroke-width="7" opacity="0.22" filter="url(#bs-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="#fbbf24" stroke-width="7" opacity="0.22" filter="url(#bs-glow)" />
    <circle class="bs-orbit-in" :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="url(#bs-gold-orbit)" stroke-width="1.9" stroke-dasharray="5 7" opacity="0.9" />
    <circle
      class="bs-orbit-out"
      :cx="O.x"
      :cy="O.y"
      :r="R2"
      fill="none"
      stroke="url(#bs-blue-orbit)"
      stroke-width="1.9"
      stroke-dasharray="5 7"
      opacity="0.86"
    />
    <g class="bs-spin">
      <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="26 295" opacity="0.9" />
      <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="58 904" opacity="0.88" />
    </g>
    <line :x1="M1.x" :y1="M1.y" :x2="M2.x" :y2="M2.y" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="3 5" opacity="0.62" />
    <circle :cx="M1.x" :cy="M1.y" r="44" fill="url(#bs-warm-halo)" />
    <circle :cx="M2.x" :cy="M2.y" r="34" fill="url(#bs-blue-halo)" />
    <circle class="bs-core-pulse" :cx="O.x" :cy="O.y" r="10" fill="none" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="2 3" opacity="0.7" />
    <circle :cx="O.x" :cy="O.y" r="4" fill="url(#bs-core)" stroke="#f8fafc" stroke-width="0.9" />
    <text
      :x="O.x"
      :y="O.y + 27"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      font-weight="700"
      fill="#e2e8f0"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.2"
      paint-order="stroke"
    >
      O
    </text>
    <circle :cx="M1.x" :cy="M1.y" r="21" fill="url(#bs-warm)" stroke="#fde68a" stroke-width="1.5" />
    <circle :cx="M2.x" :cy="M2.y" r="13" fill="url(#bs-blue)" stroke="#bfdbfe" stroke-width="1.3" />
    <ellipse :cx="M1.x - 7" :cy="M1.y - 9" rx="8" ry="3.8" :transform="`rotate(-28 ${M1.x - 7} ${M1.y - 9})`" fill="#ffffff" opacity="0.3" />
    <ellipse :cx="M2.x - 4.5" :cy="M2.y - 6" rx="5" ry="2.4" :transform="`rotate(-28 ${M2.x - 4.5} ${M2.y - 6})`" fill="#ffffff" opacity="0.32" />
    <text
      :x="M1.x"
      :y="M1.y - 31"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="19"
      font-weight="700"
      fill="#fde68a"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      m<tspan dy="4" font-size="11.5">1</tspan>
    </text>
    <text
      :x="M2.x"
      :y="M2.y - 24"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="19"
      font-weight="700"
      fill="#93c5fd"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      m<tspan dy="4" font-size="11.5">2</tspan>
    </text>
    <text
      :x="O.x - R1 / 2"
      :y="O.y - 14"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15.5"
      font-weight="600"
      fill="#fde68a"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      r<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text
      :x="O.x + R2 / 2"
      :y="O.y - 14"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15.5"
      font-weight="600"
      fill="#93c5fd"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      r<tspan dy="4" font-size="11">2</tspan>
    </text>
    <text
      :x="(M1.x + M2.x) / 2"
      :y="O.y + 33"
      font-family="KaTeX_Main"
      font-size="15"
      font-weight="600"
      fill="#e2e8f0"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      两星间距 L
    </text>
  </svg>
</template>

<style scoped>
.bs-star {
  animation: bs-twinkle 3.8s ease-in-out infinite;
}

.bs-tw2 {
  animation-delay: -1.3s;
}

.bs-tw3 {
  animation-delay: -2.5s;
}

.bs-orbit-in {
  animation: bs-flow-in 2.6s linear infinite;
}

.bs-orbit-out {
  animation: bs-flow-out 4.2s linear infinite;
}

.bs-spin {
  transform-origin: 224px 160px;
  transform-box: view-box;
  animation: bs-spin 6.4s linear infinite;
}

.bs-core-pulse {
  transform-origin: center;
  transform-box: fill-box;
  animation: bs-pulse 2.8s ease-in-out infinite;
}

@keyframes bs-twinkle {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.7;
  }
}

@keyframes bs-flow-in {
  to {
    stroke-dashoffset: -24;
  }
}

@keyframes bs-flow-out {
  to {
    stroke-dashoffset: -24;
  }
}

@keyframes bs-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes bs-pulse {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.82);
  }

  50% {
    opacity: 0.95;
    transform: scale(1.18);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bs-star,
  .bs-orbit-in,
  .bs-orbit-out,
  .bs-spin,
  .bs-core-pulse {
    animation: none;
  }
}
</style>
