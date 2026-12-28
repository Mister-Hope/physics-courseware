<template>
  <!-- 第 13 页例题：单摆从最大偏角处释放，标出悬点、摆长 l、偏角 θ 与最低点 O -->
  <svg
    width="300"
    height="340"
    viewBox="0 0 300 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; margin: 0 auto"
    aria-label="单摆从最大偏角处由静止释放，摆长为 l，最大偏角为 theta，最低点为 O"
  >
    <defs>
      <linearGradient id="pe-bar" x1="86" y1="32" x2="214" y2="40" gradientUnits="userSpaceOnUse">
        <stop stop-color="#475569" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="pe-str" x1="30" y1="244" x2="150" y2="36" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e2a846" />
        <stop offset="0.55" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
      <radialGradient id="pe-bob" cx="0.36" cy="0.3" r="0.75">
        <stop stop-color="#fff5cc" />
        <stop offset="0.38" stop-color="#f0b858" />
        <stop offset="1" stop-color="#b76815" />
      </radialGradient>
      <radialGradient id="pe-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter id="pe-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7" /></filter>
      <filter id="pe-soft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#e2a846" flood-opacity="0.26" />
      </filter>
    </defs>
    <ellipse cx="120" cy="234" rx="132" ry="112" fill="url(#pe-aura)" opacity="0.35" />
    <circle cx="30" cy="244" r="36" fill="url(#pe-aura)" class="pe-breathe" />
    <rect x="86" y="30" width="128" height="8" rx="4" fill="url(#pe-bar)" />
    <rect x="100" y="38" width="16" height="5" rx="2" fill="#64748b" opacity="0.8" />
    <rect x="184" y="38" width="16" height="5" rx="2" fill="#64748b" opacity="0.8" />
    <circle cx="150" cy="36" r="11" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.6" />
    <circle cx="150" cy="36" r="4.5" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1" />
    <line x1="150" y1="43" x2="150" y2="268" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 8" opacity="0.55" />
    <path d="M 30 244 A 240 240 0 0 0 150 276" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="2 8" stroke-linecap="round" opacity="0.64" />
    <path
      d="M 45.4 260 A 240 240 0 0 0 68 267.1 M 86 273.2 A 240 240 0 0 0 114 275.3"
      stroke="#e2a846"
      stroke-width="2"
      stroke-linecap="round"
      opacity="0.55"
    />
    <path d="M 30 244 L 150 36" stroke="url(#pe-str)" stroke-width="2.8" stroke-linecap="round" filter="url(#pe-soft)" />
    <path d="M 150 84 A 48 48 0 0 1 126.4 76.5" stroke="#f6c65b" stroke-width="2.8" stroke-linecap="round" />
    <path d="M 150 84 L 150 81" stroke="#f6c65b" stroke-width="1.2" opacity="0.4" />
    <text x="128" y="101" font-size="19" fill="#f6c65b" font-family="KaTeX_Math" font-style="italic" font-weight="600">θ</text>
    <g transform="rotate(39.8 90 144)">
      <text
        x="90"
        y="146"
        font-size="19"
        fill="#5eead4"
        font-family="KaTeX_Math"
        font-style="italic"
        font-weight="600"
        text-anchor="middle"
        stroke="#090d1a"
        stroke-width="4"
        paint-order="stroke"
      >
        l
      </text>
    </g>
    <circle cx="30" cy="244" r="22" fill="#e2a846" opacity="0.34" filter="url(#pe-glow)" />
    <circle cx="30" cy="244" r="12" fill="url(#pe-bob)" stroke="#fde68a" stroke-width="1.2" />
    <ellipse cx="26" cy="239" rx="4" ry="2.6" fill="#fffbe6" opacity="0.78" transform="rotate(-38 26 239)" />
    <line x1="36" y1="230" x2="46" y2="213" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" opacity="0.72" />
    <line x1="43" y1="236" x2="59" y2="226" stroke="#f8fafc" stroke-width="1.5" stroke-linecap="round" opacity="0.46" />
    <circle cx="150" cy="276" r="10" fill="none" stroke="#94a3b8" stroke-width="1.4" opacity="0.5" />
    <circle cx="150" cy="276" r="5" fill="#0f172a" stroke="#94a3b8" stroke-width="2" />
    <text x="165" y="284" font-size="18" fill="#cbd5e1" font-family="KaTeX_Math" font-style="italic" stroke="#090d1a" stroke-width="4" paint-order="stroke">
      O
    </text>
  </svg>
</template>
<style scoped>
.pe-breathe {
  animation: pe-breathe 3.2s ease-in-out infinite;
}

@keyframes pe-breathe {
  0%,
  100% {
    opacity: 0.35;
  }

  50% {
    opacity: 0.62;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pe-breathe {
    opacity: 0.45;
    animation: none;
  }
}
</style>
