<template>
  <!-- 第 7 页（现实中的机械能损失）：物体沿斜面下滑所受的三个力——重力 G、支持力 F_N（垂直于运动方向、
       不做功）、阻力 F_f（沿斜面向上、做负功）。三个力都从物块的几何中心出发；速度另画在物块旁侧。
       视觉：玻璃质感斜面 + 渐变金属物块 + 力箭头微光 + 沿坡流动的微尘。 -->
  <svg class="fig-incline-force" viewBox="0 0 840 286" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="if-ground" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="if-rail" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.55" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
      <linearGradient id="if-slope" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="0.55" stop-color="#334155" stop-opacity="0.18" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.02" />
      </linearGradient>
      <linearGradient id="if-block" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.45" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <radialGradient id="if-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.38" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <filter id="if-shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#020617" flood-opacity="0.55" />
      </filter>
      <filter id="if-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- 斜面下的冷色三角体 -->
    <path d="M 120 244 L 700 118 L 700 244 Z" fill="url(#if-slope)" />
    <!-- 地面 -->
    <line x1="40" y1="244" x2="800" y2="244" stroke="url(#if-ground)" stroke-width="3.2" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 44, y: 245 }" :to="{ x: 796, y: 245 }" side="below" :thickness="12" :gap="22" />

    <!-- 斜面 -->
    <line x1="120" y1="244" x2="700" y2="118" stroke="url(#if-rail)" stroke-width="6" stroke-linecap="round" />
    <line x1="126" y1="240" x2="700" y2="116" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.35" />
    <!-- 沿坡流动的微尘（示意物体下滑方向） -->
    <path
      class="if-flow"
      d="M 552 152 L 668 127"
      fill="none"
      stroke="#93c5fd"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-dasharray="3 11"
      opacity="0.55"
    />

    <!-- 倾角 -->
    <path d="M 232 244 A 112 112 0 0 0 229.4 220.2" fill="none" stroke="#fbbf24" stroke-width="2.2" />
    <text x="242" y="236" font-size="18" fill="#fbbf24" font-family="KaTeX_Math" font-style="italic" font-weight="600">θ</text>

    <!-- 物块（中心 438,171，沿斜面倾角 -12.26°） -->
    <circle cx="438" cy="171" r="46" fill="url(#if-halo)" class="if-breathe" />
    <g transform="rotate(-12.26 438 171)" filter="url(#if-shadow)">
      <rect x="410" y="154" width="56" height="34" rx="7" fill="url(#if-block)" stroke="#fde68a" stroke-width="1.8" />
      <rect x="416" y="158" width="44" height="5" rx="2.5" fill="#ffffff" opacity="0.45" />
    </g>

    <!-- 三个力都从几何中心出发 -->
    <g filter="url(#if-glow)">
      <CourseArrow :from="{ x: 438, y: 171 }" :to="{ x: 438, y: 233 }" stroke="#f87171" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 438, y: 171 }" :to="{ x: 424.8, y: 110.4 }" stroke="#60a5fa" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 438, y: 171 }" :to="{ x: 492.7, y: 159.1 }" stroke="#2dd4bf" :stroke-width="3.2" />
    </g>
    <text x="450" y="218" font-size="18" fill="#fca5a5" font-family="KaTeX_Math" font-style="italic" font-weight="600">G</text>
    <text x="376" y="118" font-size="18" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      F
      <tspan font-size="11" dy="3">N</tspan>
    </text>
    <text x="500" y="156" font-size="18" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      F
      <tspan font-size="11" dy="3">f</tspan>
    </text>

    <!-- 速度：沿斜面向下，画在物块左下方旁侧 -->
    <CourseArrow :from="{ x: 374, y: 203 }" :to="{ x: 310, y: 217 }" stroke="#93c5fd" :stroke-width="2.6" />
    <text x="322" y="198" font-size="17" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>
  </svg>
</template>

<style scoped>
.fig-incline-force {
  display: block;
  width: 100%;
  min-width: 760px;
  height: auto;
}

.if-breathe {
  animation: if-breathe 3.2s ease-in-out infinite;
}

.if-flow {
  animation: if-flow 2.2s linear infinite;
}

@keyframes if-breathe {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

@keyframes if-flow {
  to {
    stroke-dashoffset: -56;
  }
}

@media (prefers-reduced-motion: reduce) {
  .if-breathe,
  .if-flow {
    animation: none;
  }
}
</style>
