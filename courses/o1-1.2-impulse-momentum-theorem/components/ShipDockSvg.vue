<!-- 第 2 页：船靠岸，码头边挂着旧轮胎；只画情境，不画受力分析。 -->
<template>
  <svg viewBox="0 0 760 300" width="760" height="300" class="o12-ship-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="船靠岸时码头边挂着旧轮胎">
    <defs>
      <linearGradient id="sd-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.32" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.02" />
      </linearGradient>
      <linearGradient id="sd-hull" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d08b52" />
        <stop offset="0.5" stop-color="#9a5b36" />
        <stop offset="1" stop-color="#5b3523" />
      </linearGradient>
      <linearGradient id="sd-cabin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
      <radialGradient id="sd-window" cx="40%" cy="30%" r="80%">
        <stop offset="0" stop-color="#fef9c3" />
        <stop offset="1" stop-color="#38bdf8" />
      </radialGradient>
      <linearGradient id="sd-pier" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
    </defs>
    <rect x="15" y="236" width="740" height="54" rx="12" fill="url(#sd-sea)" />
    <path
      d="M 10 246 C 70 238 130 254 190 246 C 250 238 310 254 370 246 C 430 238 490 254 550 246 C 610 238 670 254 730 246"
      fill="none"
      stroke="var(--c-neutral-700)"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path
      d="M 30 266 C 90 258 150 274 210 266 C 270 258 330 274 390 266 C 450 258 510 274 570 266 C 630 258 690 274 740 266"
      fill="none"
      stroke="var(--c-neutral-700)"
      stroke-width="2.4"
      stroke-linecap="round"
      opacity="0.55"
    />
    <rect x="588" y="110" width="152" height="112" rx="7" fill="url(#sd-pier)" stroke="var(--c-border-glow)" stroke-width="2.2" />
    <line x1="602" y1="146" x2="726" y2="146" stroke="#94a3b8" stroke-width="1.5" opacity="0.55" />
    <line x1="602" y1="184" x2="726" y2="184" stroke="#94a3b8" stroke-width="1.5" opacity="0.4" />
    <line x1="588" y1="110" x2="740" y2="110" stroke="var(--c-border-glow)" stroke-width="3" stroke-linecap="round" />
    <rect x="606" y="222" width="14" height="38" fill="var(--c-neutral-700)" />
    <rect x="706" y="222" width="14" height="38" fill="var(--c-neutral-700)" />
    <g fill="none" stroke="var(--c-accent)" stroke-width="8" stroke-linecap="round" filter="drop-shadow(0 1px 2px rgb(0 0 0 / 35%))">
      <circle cx="576" cy="128" r="17" />
      <circle cx="576" cy="168" r="17" />
      <circle cx="576" cy="208" r="17" />
    </g>
    <g fill="none" stroke="var(--c-neutral-900)" stroke-width="2.4">
      <circle cx="576" cy="128" r="9" />
      <circle cx="576" cy="168" r="9" />
      <circle cx="576" cy="208" r="9" />
    </g>
    <path d="M 56 176 L 470 176 L 434 232 L 94 232 Z" fill="url(#sd-hull)" stroke="var(--c-border-glow)" stroke-width="2.2" stroke-linejoin="round" />
    <path d="M 78 194 L 448 194" stroke="#fde68a" stroke-width="2" opacity="0.32" />
    <path d="M 112 210 L 430 210" stroke="#1e293b" stroke-width="2" opacity="0.45" />
    <rect x="168" y="110" width="170" height="64" rx="10" fill="url(#sd-cabin)" stroke="var(--c-border)" stroke-width="2" />
    <rect x="188" y="126" width="34" height="22" rx="5" fill="url(#sd-window)" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <rect x="252" y="126" width="34" height="22" rx="5" fill="url(#sd-window)" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <line x1="168" y1="176" x2="338" y2="176" stroke="var(--c-accent)" stroke-width="3" opacity="0.5" />
    <CourseArrow :from="{ x: 458, y: 78 }" :to="{ x: 572, y: 78 }" stroke="var(--c-accent-2)" :stroke-width="3.4" />
    <text x="515" y="58" fill="var(--c-accent-2)" font-family="system-ui, sans-serif" font-size="24" text-anchor="middle">靠岸</text>
    <text x="644" y="164" fill="var(--c-text-dim)" font-family="system-ui, sans-serif" font-size="24" text-anchor="middle">码头</text>
    <line x1="646" y1="126" x2="600" y2="142" stroke="var(--c-accent)" stroke-width="2" stroke-dasharray="6 5" />
    <text x="652" y="100" fill="var(--c-accent)" font-family="system-ui, sans-serif" font-size="24" text-anchor="middle">旧轮胎</text>
  </svg>
</template>
