<template>
  <!-- 第 14 页练习：小球从光滑曲面的 A（h1、v1）滑到 B（h2、v2），只画题目给定的量与运动方向 -->
  <svg
    width="340"
    height="300"
    viewBox="0 0 340 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; margin: 0 auto"
    aria-label="光滑曲面上的 A、B 两点，A 高度 h1、速度 v1，B 高度 h2、速度 v2"
  >
    <defs>
      <linearGradient id="st-rail" x1="50" y1="30" x2="310" y2="205" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e2e8f0" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#e2e8f0" />
      </linearGradient>
      <linearGradient id="st-ground" x1="20" y1="270" x2="330" y2="270" gradientUnits="userSpaceOnUse">
        <stop stop-color="#475569" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <radialGradient id="st-a" cx="0.35" cy="0.3" r="0.78">
        <stop stop-color="#fde68a" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a15c0b" />
      </radialGradient>
      <radialGradient id="st-b" cx="0.35" cy="0.3" r="0.78">
        <stop stop-color="#bfdbfe" />
        <stop offset="0.45" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="st-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="st-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
    <ellipse cx="150" cy="150" rx="158" ry="138" fill="url(#st-aura)" opacity="0.4" />
    <line x1="20" y1="270" x2="330" y2="270" stroke="url(#st-ground)" stroke-width="3" />
    <SurfaceHatch :from="{ x: 24, y: 272 }" :to="{ x: 326, y: 272 }" side="below" :thickness="12" :gap="22" />
    <path d="M 50 30 C 50 150 120 205 310 205" stroke="#60a5fa" stroke-width="10" stroke-linecap="round" opacity="0.22" filter="url(#st-glow)" />
    <path d="M 50 30 C 50 150 120 205 310 205" stroke="url(#st-rail)" stroke-width="7" stroke-linecap="round" />
    <path d="M 52.2 30 C 52.2 148 121 201 310 201" stroke="#f8fafc" stroke-width="1.2" stroke-linecap="round" opacity="0.48" />
    <line x1="55" y1="86" x2="55" y2="270" stroke="#2dd4bf" stroke-width="1.8" stroke-dasharray="4 7" opacity="0.76" />
    <line x1="250" y1="205" x2="250" y2="270" stroke="#2dd4bf" stroke-width="1.8" stroke-dasharray="4 7" opacity="0.76" />
    <path d="M 40 270 H 70 M 40 270 V 86 M 45 96 L 40 86 L 35 96" stroke="#2dd4bf" stroke-width="1.4" opacity="0.7" />
    <path d="M 238 270 H 262 M 238 270 V 205 M 243 215 L 238 205 L 233 215" stroke="#2dd4bf" stroke-width="1.4" opacity="0.7" />
    <text x="15" y="172" font-size="19" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h<tspan dy="5" font-size="13">1</tspan>
    </text>
    <text x="205" y="241" font-size="19" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h<tspan dy="5" font-size="13">2</tspan>
    </text>
    <circle cx="55" cy="80" r="22" fill="#e2a846" opacity="0.24" filter="url(#st-glow)" class="st-breathe" />
    <circle cx="250" cy="205" r="22" fill="#60a5fa" opacity="0.25" filter="url(#st-glow)" class="st-breathe" />
    <circle cx="55" cy="80" r="12" fill="url(#st-a)" stroke="#fde68a" stroke-width="1.2" />
    <circle cx="250" cy="205" r="12" fill="url(#st-b)" stroke="#bfdbfe" stroke-width="1.2" />
    <ellipse cx="51" cy="75" rx="4" ry="2.4" fill="#fffbe6" opacity="0.72" transform="rotate(-25 51 75)" />
    <ellipse cx="246" cy="200" rx="4" ry="2.4" fill="#eff6ff" opacity="0.72" transform="rotate(-25 246 200)" />
    <text x="22" y="62" font-size="20" font-weight="700" fill="#f1f5f9" font-family="KaTeX_Main" stroke="#090d1a" stroke-width="4" paint-order="stroke">A</text>
    <text x="218" y="188" font-size="20" font-weight="700" fill="#f1f5f9" font-family="KaTeX_Main" stroke="#090d1a" stroke-width="4" paint-order="stroke">
      B
    </text>
    <CourseArrow :from="{ x: 58, y: 87 }" :to="{ x: 84, y: 142 }" stroke="#60a5fa" :stroke-width="3.4" />
    <text x="86" y="127" font-size="17" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v<tspan dy="4" font-size="11">1</tspan></text>
    <CourseArrow :from="{ x: 260, y: 205 }" :to="{ x: 316, y: 205 }" stroke="#60a5fa" :stroke-width="3.4" />
    <text x="276" y="191" font-size="17" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v<tspan dy="4" font-size="11">2</tspan></text>
  </svg>
</template>
<style scoped>
.st-breathe {
  animation: st-breathe 3.4s ease-in-out infinite;
}

@keyframes st-breathe {
  0%,
  100% {
    opacity: 0.42;
  }

  50% {
    opacity: 0.8;
  }
}

@media (prefers-reduced-motion: reduce) {
  .st-breathe {
    opacity: 0.58;
    animation: none;
  }
}
</style>
