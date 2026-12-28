<template>
  <!-- 第 14 页例题图：足球被踢出后沿曲线升到最高点——已知量是最大高度 5 m 与最高点速度 20 m/s（题面给的量常显） -->
  <svg
    viewBox="0 0 620 340"
    width="100%"
    style="display: block; max-width: 620px; margin: 0 auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="足球被踢出后升到 5 米高的最高点，最高点速度为 20 米每秒"
  >
    <defs>
      <linearGradient id="fb-ground" x1="30" y1="300" x2="590" y2="300" gradientUnits="userSpaceOnUse">
        <stop stop-color="#475569" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="fb-flight" x1="116" y1="274" x2="364" y2="108" gradientUnits="userSpaceOnUse">
        <stop stop-color="#2dd4bf" />
        <stop offset="0.48" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#c4b5fd" />
      </linearGradient>
      <radialGradient id="fb-skin" cx="0.34" cy="0.28" r="0.82">
        <stop stop-color="#ffffff" />
        <stop offset="0.52" stop-color="#e2e8f0" />
        <stop offset="0.84" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </radialGradient>
      <radialGradient id="fb-halo" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#60a5fa" stop-opacity="0.42" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="fb-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" /></filter>
      <filter id="fb-shadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3" /></filter>
      <g id="fb-ball">
        <circle r="26" fill="url(#fb-skin)" stroke="#e2e8f0" stroke-width="1.8" />
        <path d="M 0 -13 L 12 -4 L 8 10 L -8 10 L -12 -4 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1" />
        <path
          d="M 0 -13 L 0 -25 M 12 -4 L 23 -9 M 8 10 L 16 21 M -8 10 L -15 21 M -12 -4 L -23 -9"
          stroke="#334155"
          stroke-width="2"
          fill="none"
          stroke-linecap="round"
        />
        <path d="M -17 -12 q 8 -8 20 -7 M -19 5 q -1 10 8 14" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.45" />
        <ellipse cx="-9" cy="-12" rx="6" ry="3" fill="#ffffff" opacity="0.55" transform="rotate(-28 -9 -12)" />
      </g>
    </defs>
    <line x1="30" y1="300" x2="590" y2="300" stroke="url(#fb-ground)" stroke-width="3" />
    <SurfaceHatch :from="{ x: 30, y: 302 }" :to="{ x: 590, y: 302 }" side="below" :thickness="14" :gap="22" color="var(--c-text-dim)" :line-width="2" />
    <path d="M 116 274 Q 240 108 364 108" fill="none" stroke="#60a5fa" stroke-width="11" stroke-dasharray="10 9" opacity="0.26" filter="url(#fb-glow)" />
    <path d="M 116 274 Q 240 108 364 108" fill="none" stroke="url(#fb-flight)" stroke-width="3" stroke-dasharray="10 7" stroke-linecap="round" />
    <path
      d="M 100 288 q -14 -5 -20 -19 M 108 292 q -17 0 -28 -9 M 92 282 q -11 -8 -13 -21"
      fill="none"
      stroke="#f0b858"
      stroke-width="2"
      stroke-linecap="round"
      opacity="0.6"
    />
    <ellipse cx="390" cy="310" rx="35" ry="5" fill="#020617" opacity="0.5" filter="url(#fb-shadow)" />
    <circle cx="390" cy="108" r="52" fill="url(#fb-halo)" class="fb-pulse" />
    <use href="#fb-ball" x="90" y="274" />
    <use href="#fb-ball" x="390" y="108" />
    <line x1="424" y1="108" x2="492" y2="108" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 7" stroke-linecap="round" opacity="0.75" />
    <line x1="478" y1="108" x2="478" y2="300" stroke="#e2a846" stroke-width="8" opacity="0.18" filter="url(#fb-glow)" />
    <line x1="478" y1="118" x2="478" y2="294" stroke="#e2a846" stroke-width="2.4" />
    <path
      d="M 470 122 L 478 107 L 486 122 M 470 290 L 478 305 L 486 290"
      fill="none"
      stroke="#e2a846"
      stroke-width="2.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <text x="496" y="210" font-size="22" fill="#f6c65b" font-weight="600" stroke="#090d1a" stroke-width="4" paint-order="stroke">
      <tspan font-family="KaTeX_Main">5</tspan><tspan dx="4" font-family="KaTeX_Main">m</tspan>
    </text>
    <CourseArrow :from="{ x: 428, y: 72 }" :to="{ x: 528, y: 72 }" stroke="#60a5fa" :stroke-width="3.2" />
    <text x="478" y="52" font-size="20" fill="#93c5fd" font-weight="600" text-anchor="middle" stroke="#090d1a" stroke-width="4" paint-order="stroke">
      <tspan font-family="KaTeX_Math" font-style="italic">v</tspan><tspan dx="4" font-family="KaTeX_Main">= 20 m/s</tspan>
    </text>
  </svg>
</template>
<style scoped>
.fb-pulse {
  animation: fb-pulse 3.2s ease-in-out infinite;
}

@keyframes fb-pulse {
  0%,
  100% {
    opacity: 0.48;
  }

  50% {
    opacity: 0.88;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fb-pulse {
    opacity: 0.7;
    animation: none;
  }
}
</style>
