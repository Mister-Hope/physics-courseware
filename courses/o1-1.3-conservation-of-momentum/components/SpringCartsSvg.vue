<!-- 第 7 页：静止的两车夹着压缩弹簧；烧断细线后两车反向弹开。左右两幅为同一时刻的对照。 -->
<template>
  <svg viewBox="0 0 920 250" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="烧断细线前两车夹着压缩弹簧，烧断细线后两车向相反方向运动">
    <defs>
      <linearGradient id="sc-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.48" stop-color="#e9a83b" />
        <stop offset="1" stop-color="#9a5a1c" />
      </linearGradient>
      <linearGradient id="sc-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bfdbfe" />
        <stop offset="0.48" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1e40af" />
      </linearGradient>
      <linearGradient id="sc-coil" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fbbf24" />
        <stop offset="0.5" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#fb7185" />
      </linearGradient>
      <radialGradient id="sc-wheel" cx="35%" cy="30%" r="72%">
        <stop offset="0" stop-color="#cbd5e1" />
        <stop offset="0.5" stop-color="#475569" />
        <stop offset="1" stop-color="#111827" />
      </radialGradient>
    </defs>
    <text x="20" y="32" fill="var(--c-text-dim)" font-family="sans-serif" font-size="26">烧断细线前</text>
    <SurfaceHatch :from="{ x: 10, y: 190 }" :to="{ x: 365, y: 190 }" side="below" />
    <circle cx="48" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
    <circle cx="122" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
    <circle cx="258" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="332" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent)" stroke-width="2" />
    <rect x="20" y="114" width="130" height="74" rx="16" fill="url(#sc-blue)" stroke="var(--c-accent-2)" stroke-width="2" />
    <rect x="230" y="114" width="130" height="74" rx="16" fill="url(#sc-gold)" stroke="var(--c-accent)" stroke-width="2" />
    <rect x="31" y="121" width="108" height="8" rx="4" fill="#fff" opacity="0.32" />
    <rect x="241" y="121" width="108" height="8" rx="4" fill="#fff" opacity="0.34" />
    <path
      d="M 150 151 L 160 136 L 170 168 L 180 136 L 190 168 L 200 136 L 210 168 L 220 136 L 230 151"
      fill="none"
      stroke="url(#sc-coil)"
      stroke-width="3.6"
      stroke-linejoin="round"
      stroke-linecap="round"
    />
    <text x="85" y="167" fill="#10204a" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">B</text>
    <text x="295" y="167" fill="#3b2208" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">A</text>

    <text x="374" y="153" fill="var(--c-text-dim)" font-family="sans-serif" font-size="26">烧断细线</text>

    <text x="500" y="32" fill="var(--c-text-dim)" font-family="sans-serif" font-size="26">烧断细线后</text>
    <SurfaceHatch :from="{ x: 400, y: 190 }" :to="{ x: 910, y: 190 }" side="below" />
    <circle cx="528" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
    <circle cx="602" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent-2)" stroke-width="2" />
    <circle cx="748" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="822" cy="192" r="12" fill="url(#sc-wheel)" stroke="var(--c-accent)" stroke-width="2" />
    <rect x="500" y="114" width="130" height="74" rx="16" fill="url(#sc-blue)" stroke="var(--c-accent-2)" stroke-width="2" />
    <rect x="720" y="114" width="130" height="74" rx="16" fill="url(#sc-gold)" stroke="var(--c-accent)" stroke-width="2" />
    <rect x="511" y="121" width="108" height="8" rx="4" fill="#fff" opacity="0.32" />
    <rect x="731" y="121" width="108" height="8" rx="4" fill="#fff" opacity="0.34" />
    <text x="565" y="167" fill="#10204a" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">B</text>
    <text x="785" y="167" fill="#3b2208" font-family="KaTeX_Math" font-style="italic" font-size="34" text-anchor="middle">A</text>

    <CourseArrow :from="{ x: 490, y: 66 }" :to="{ x: 398, y: 66 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="444" y="46" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      v<tspan dy="6" font-size="23">B</tspan>
    </text>
    <CourseArrow :from="{ x: 860, y: 66 }" :to="{ x: 914, y: 66 }" stroke="var(--c-velocity)" :stroke-width="3.4" />
    <text x="884" y="46" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      v<tspan dy="6" font-size="23">A</tspan>
    </text>
  </svg>
</template>
