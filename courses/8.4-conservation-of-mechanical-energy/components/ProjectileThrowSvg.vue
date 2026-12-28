<template>
  <!-- 第 15 页例题：从 h 高处以 30° 斜向上抛出的石块，标出抛出点、初速度方向、仰角与落地点 -->
  <svg
    width="340"
    height="320"
    viewBox="0 0 340 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; margin: 0 auto"
    aria-label="从离地 10 米高处以 30 度仰角斜向上抛出的石块，沿虚线抛物线落到地面"
  >
    <defs>
      <linearGradient id="pj-ground" x1="20" y1="290" x2="330" y2="290" gradientUnits="userSpaceOnUse">
        <stop stop-color="#475569" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <radialGradient id="pj-ball" cx="0.35" cy="0.3" r="0.76">
        <stop stop-color="#fff1c2" />
        <stop offset="0.42" stop-color="#f0b858" />
        <stop offset="1" stop-color="#b76815" />
      </radialGradient>
      <radialGradient id="pj-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="pj-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" /></filter>
      <filter id="pj-shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <ellipse cx="190" cy="200" rx="150" ry="125" fill="url(#pj-aura)" opacity="0.45" />
    <line x1="20" y1="290" x2="330" y2="290" stroke="url(#pj-ground)" stroke-width="3" />
    <SurfaceHatch :from="{ x: 24, y: 292 }" :to="{ x: 326, y: 292 }" side="below" :thickness="14" :gap="22" />
    <line x1="112" y1="80" x2="330" y2="80" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 8" stroke-linecap="round" opacity="0.5" />
    <path d="M 100 80 Q 210 10 300 290" stroke="#60a5fa" stroke-width="9" stroke-dasharray="10 8" opacity="0.23" filter="url(#pj-glow)" />
    <path d="M 100 80 Q 210 10 300 290" stroke="#60a5fa" stroke-width="2.6" stroke-dasharray="9 7" stroke-linecap="round" opacity="0.95" />
    <circle cx="100" cy="80" r="22" fill="#f0b858" opacity="0.25" filter="url(#pj-glow)" class="pj-breathe" />
    <circle cx="300" cy="290" r="8" fill="#93c5fd" opacity="0.45" />
    <circle cx="300" cy="290" r="15" fill="none" stroke="#60a5fa" stroke-width="1.5" opacity="0.6" />
    <circle cx="300" cy="290" r="23" fill="none" stroke="#60a5fa" stroke-width="1" opacity="0.3" />
    <rect x="286" y="274" width="28" height="8" rx="4" fill="#0f172a" opacity="0.65" filter="url(#pj-shadow)" />
    <rect x="86" y="66" width="28" height="8" rx="4" fill="#0f172a" opacity="0.65" filter="url(#pj-shadow)" />
    <circle cx="100" cy="80" r="8.5" fill="url(#pj-ball)" stroke="#fde68a" stroke-width="1.2" />
    <circle cx="300" cy="290" r="6" fill="url(#pj-ball)" stroke="#fde68a" stroke-width="1" />
    <ellipse cx="297" cy="287.5" rx="2.2" ry="1.4" fill="#fffbe6" opacity="0.8" />
    <CourseArrow :from="{ x: 100, y: 80 }" :to="{ x: 182, y: 33.4 }" stroke="#60a5fa" :stroke-width="3.4" />
    <path d="M 145 80 A 45 45 0 0 0 138.4 57.1" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round" />
    <text x="152" y="71" font-size="16" fill="#bfdbfe" font-family="KaTeX_Main" font-weight="600">30°</text>
    <text x="184" y="25" font-size="19" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      v<tspan dy="4" font-size="12">0</tspan>
    </text>
    <line x1="55" y1="88" x2="55" y2="282" stroke="#34d399" stroke-width="2.2" />
    <path d="M 48 96 L 55 86 L 62 96 M 48 274 L 55 284 L 62 274" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="66" y="168" width="102" height="28" rx="14" fill="#090d1a" fill-opacity="0.78" stroke="#34d399" stroke-opacity="0.28" />
    <text x="76" y="188" font-size="17" fill="#5eead4" font-family="KaTeX_Math" font-style="italic" font-weight="600">
      h<tspan dx="2" font-family="KaTeX_Main" font-style="normal">= 10 m</tspan>
    </text>
  </svg>
</template>
<style scoped>
.pj-breathe {
  animation: pj-breathe 3s ease-in-out infinite;
}

@keyframes pj-breathe {
  0%,
  100% {
    opacity: 0.4;
  }

  50% {
    opacity: 0.78;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pj-breathe {
    opacity: 0.58;
    animation: none;
  }
}
</style>
