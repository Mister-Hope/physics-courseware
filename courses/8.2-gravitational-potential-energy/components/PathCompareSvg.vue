<template>
  <!-- 第 4 页结论图：同一物体从 A 到 B 的三条路径（竖直下落 / 沿斜面 / 沿曲面），两条等高虚线 → 三者的高度差相同。 -->
  <svg
    viewBox="0 0 580 220"
    width="100%"
    style="display: block; max-width: 430px; margin: 0 auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="竖直下落、沿斜面、沿曲面三条路径的高度差相同"
  >
    <defs>
      <linearGradient id="pc-height" x1="60" y1="45" x2="520" y2="45" gradientUnits="userSpaceOnUse">
        <stop stop-color="#94a3b8" stop-opacity="0.15" />
        <stop offset="0.5" stop-color="#cbd5e1" stop-opacity="0.85" />
        <stop offset="1" stop-color="#94a3b8" stop-opacity="0.15" />
      </linearGradient>
      <linearGradient id="pc-gold" x1="270" y1="45" x2="420" y2="160" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <filter id="pc-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
      <radialGradient id="pc-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#60a5fa" stop-opacity="0.13" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="280" cy="118" rx="230" ry="102" fill="url(#pc-aura)" />
    <SurfaceHatch :from="{ x: 40, y: 160 }" :to="{ x: 540, y: 160 }" side="below" :thickness="12" :gap="20" color="#94a3b8" />
    <line x1="60" y1="45" x2="520" y2="45" stroke="url(#pc-height)" stroke-width="1.8" stroke-dasharray="3 8" stroke-linecap="round" />
    <line x1="60" y1="160" x2="520" y2="160" stroke="#94a3b8" stroke-width="1.8" opacity="0.55" />
    <path d="M 270 45 L 270 160" fill="none" stroke="#60a5fa" stroke-width="3.4" stroke-linecap="round" />
    <path
      d="M 270 45 L 120 160 L 270 160"
      fill="none"
      stroke="#a78bfa"
      stroke-width="8"
      stroke-linejoin="round"
      stroke-linecap="round"
      opacity="0.2"
      filter="url(#pc-glow)"
    />
    <path d="M 270 45 L 120 160 L 270 160" fill="none" stroke="#a78bfa" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" />
    <path d="M 270 45 C 450 80 450 130 270 160" fill="none" stroke="#e2a846" stroke-width="9" stroke-linecap="round" opacity="0.24" filter="url(#pc-glow)" />
    <path d="M 270 45 C 450 80 450 130 270 160" fill="none" stroke="url(#pc-gold)" stroke-width="3.8" stroke-linecap="round" />
    <path d="M 298 76 C 354 88 393 106 399 131" fill="none" stroke="#fff7d6" stroke-width="1.5" stroke-linecap="round" opacity="0.5" stroke-dasharray="2 9" />
    <circle cx="120" cy="160" r="6" fill="#c4b5fd" stroke="#ede9fe" stroke-width="1" />
    <circle cx="270" cy="45" r="9" fill="#e2a846" fill-opacity="0.2" />
    <circle cx="270" cy="45" r="6.8" fill="#f8fafc" stroke="#e2a846" stroke-width="2.2" />
    <circle cx="270" cy="160" r="9" fill="#e2a846" fill-opacity="0.2" />
    <circle cx="270" cy="160" r="6.8" fill="#f8fafc" stroke="#e2a846" stroke-width="2.2" />
    <g class="pcs-lbl" font-size="22" font-weight="700" font-family="system-ui">
      <text x="255" y="34" text-anchor="end" fill="#f1f5f9">A</text>
      <text x="288" y="184" fill="#f1f5f9">B</text>
      <text x="520" y="38" text-anchor="end" fill="#f6c65b" font-family="KaTeX_Math" font-style="italic">
        h<tspan font-family="KaTeX_Main" font-style="normal" font-size="14" dy="5">1</tspan>
      </text>
      <text x="520" y="153" text-anchor="end" fill="#f6c65b" font-family="KaTeX_Math" font-style="italic">
        h<tspan font-family="KaTeX_Main" font-style="normal" font-size="14" dy="5">2</tspan>
      </text>
    </g>
    <path
      d="M 270 58 V 78 M 265 68 L 270 57 L 275 68"
      fill="none"
      stroke="#f6c65b"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.85"
    />
  </svg>
</template>

<style scoped>
.pcs-lbl {
  paint-order: stroke;
  stroke: var(--c-bg-soft);
  stroke-linejoin: round;
  stroke-width: 4px;
}
</style>
