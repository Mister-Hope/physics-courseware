<template>
  <!-- 第 16 页练习：竖直弹簧把小球从压缩位置 A 经原长位置 B 弹到最高点 C -->
  <svg
    width="220"
    height="340"
    viewBox="0 0 220 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; margin: 0 auto"
    aria-label="竖直弹簧上的小球从压缩位置 A 经原长位置 B 运动到最高点 C"
  >
    <defs>
      <linearGradient id="sb-ground" x1="20" y1="310" x2="200" y2="310" gradientUnits="userSpaceOnUse">
        <stop stop-color="#475569" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="sb-spring" x1="92" y1="310" x2="128" y2="310" gradientUnits="userSpaceOnUse">
        <stop stop-color="#94a3b8" />
        <stop offset="0.5" stop-color="#f1f5f9" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
      <linearGradient id="sb-dash" x1="0" y1="120" x2="0" y2="310" gradientUnits="userSpaceOnUse">
        <stop stop-color="#f472b6" stop-opacity="0.2" />
        <stop offset="0.45" stop-color="#94a3b8" stop-opacity="0.6" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.7" />
      </linearGradient>
      <radialGradient id="sb-ball" cx="0.35" cy="0.3" r="0.78">
        <stop stop-color="#fff5cc" />
        <stop offset="0.4" stop-color="#f0b858" />
        <stop offset="1" stop-color="#b76815" />
      </radialGradient>
      <radialGradient id="sb-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter id="sb-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7" /></filter>
    </defs>
    <ellipse cx="110" cy="246" rx="92" ry="122" fill="url(#sb-aura)" opacity="0.24" />
    <line x1="110" y1="78" x2="110" y2="310" stroke="url(#sb-dash)" stroke-width="1.8" stroke-dasharray="3 8" stroke-linecap="round" />
    <path
      d="M 110 310 L 98 261 L 122 247 L 98 233 L 122 219 L 102 210"
      stroke="#94a3b8"
      stroke-width="1.8"
      stroke-linejoin="round"
      stroke-linecap="round"
      stroke-dasharray="2 4"
      opacity="0.38"
    />
    <line x1="76" y1="212" x2="144" y2="212" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 5" opacity="0.48" />
    <path
      d="M 110 310 L 96 303 L 124 296 L 96 289 L 124 282 L 96 275 L 124 268 L 96 261 L 116 256 L 106 252"
      stroke="#60a5fa"
      stroke-width="7"
      stroke-linejoin="round"
      stroke-linecap="round"
      opacity="0.25"
      filter="url(#sb-glow)"
    />
    <path
      d="M 110 310 L 96 303 L 124 296 L 96 289 L 124 282 L 96 275 L 124 268 L 96 261 L 116 256 L 106 252"
      stroke="url(#sb-spring)"
      stroke-width="2.8"
      stroke-linejoin="round"
      stroke-linecap="round"
    />
    <ellipse cx="110" cy="310" rx="30" ry="4.5" fill="#64748b" />
    <line x1="20" y1="310" x2="200" y2="310" stroke="url(#sb-ground)" stroke-width="3" />
    <SurfaceHatch :from="{ x: 24, y: 312 }" :to="{ x: 196, y: 312 }" side="below" :thickness="12" :gap="20" />
    <circle cx="110" cy="240" r="34" fill="#e2a846" opacity="0.34" filter="url(#sb-glow)" class="sb-breathe" />
    <circle cx="110" cy="120" r="12" fill="none" stroke="#f472b6" stroke-width="2" stroke-dasharray="4 4" opacity="0.62" />
    <circle cx="110" cy="120" r="4" fill="#f472b6" opacity="0.42" />
    <circle cx="110" cy="200" r="12" fill="#0f172a" fill-opacity="0.45" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" opacity="0.88" />
    <circle cx="110" cy="240" r="12.5" fill="url(#sb-ball)" stroke="#fde68a" stroke-width="1.2" />
    <ellipse cx="106" cy="235" rx="4" ry="2.6" fill="#fffbe6" opacity="0.78" transform="rotate(-25 106 235)" />
    <g font-family="KaTeX_Main" font-size="19" font-weight="700">
      <circle cx="144" cy="240" r="12" fill="#e2a846" fill-opacity="0.16" />
      <text x="144" y="246" fill="#fde68a" text-anchor="middle">A</text>
      <circle cx="144" cy="200" r="12" fill="#94a3b8" fill-opacity="0.13" />
      <text x="144" y="206" fill="#cbd5e1" text-anchor="middle">B</text>
      <circle cx="144" cy="120" r="12" fill="#f472b6" fill-opacity="0.13" />
      <text x="144" y="126" fill="#f9a8d4" text-anchor="middle">C</text>
    </g>
    <rect x="57" y="181" width="42" height="23" rx="11.5" fill="#090d1a" fill-opacity="0.85" stroke="#94a3b8" stroke-opacity="0.3" />
    <text x="78" y="197" font-size="13" fill="#cbd5e1" font-family="system-ui" text-anchor="middle">原长</text>
  </svg>
</template>
<style scoped>
.sb-breathe {
  animation: sb-breathe 3s ease-in-out infinite;
}

@keyframes sb-breathe {
  0%,
  100% {
    opacity: 0.38;
  }

  50% {
    opacity: 0.72;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sb-breathe {
    opacity: 0.52;
    animation: none;
  }
}
</style>
