<!-- 第 2 页：船靠岸，码头边挂着旧轮胎；只画情境，不画受力分析。 -->
<template>
  <svg viewBox="0 0 760 300" width="760" height="300" class="o12-ship-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="船靠岸时码头边挂着旧轮胎">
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
    <rect x="588" y="110" width="152" height="112" rx="5" fill="var(--c-surface-solid)" stroke="var(--c-border-glow)" stroke-width="2.2" />
    <line x1="588" y1="110" x2="740" y2="110" stroke="var(--c-border-glow)" stroke-width="3" stroke-linecap="round" />
    <rect x="606" y="222" width="14" height="38" fill="var(--c-neutral-700)" />
    <rect x="706" y="222" width="14" height="38" fill="var(--c-neutral-700)" />
    <g fill="none" stroke="var(--c-accent)" stroke-width="7">
      <circle cx="576" cy="128" r="17" />
      <circle cx="576" cy="168" r="17" />
      <circle cx="576" cy="208" r="17" />
    </g>
    <g fill="none" stroke="var(--c-neutral-900)" stroke-width="2.4">
      <circle cx="576" cy="128" r="9" />
      <circle cx="576" cy="168" r="9" />
      <circle cx="576" cy="208" r="9" />
    </g>
    <path d="M 56 176 L 470 176 L 434 232 L 94 232 Z" fill="var(--c-surface-solid)" stroke="var(--c-border-glow)" stroke-width="2.2" />
    <rect x="168" y="110" width="170" height="64" rx="8" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="2" />
    <rect x="190" y="126" width="30" height="20" rx="4" fill="var(--c-physics)" opacity="0.65" />
    <rect x="254" y="126" width="30" height="20" rx="4" fill="var(--c-physics)" opacity="0.65" />
    <line x1="168" y1="176" x2="338" y2="176" stroke="var(--c-accent)" stroke-width="3" opacity="0.5" />
    <CourseArrow :from="{ x: 458, y: 78 }" :to="{ x: 572, y: 78 }" stroke="var(--c-accent-2)" :stroke-width="3.4" />
    <text x="515" y="58" fill="var(--c-accent-2)" font-family="system-ui, sans-serif" font-size="24" text-anchor="middle">靠岸</text>
    <text x="644" y="164" fill="var(--c-text-dim)" font-family="system-ui, sans-serif" font-size="24" text-anchor="middle">码头</text>
    <line x1="646" y1="126" x2="600" y2="142" stroke="var(--c-accent)" stroke-width="2" stroke-dasharray="6 5" />
    <text x="652" y="100" fill="var(--c-accent)" font-family="system-ui, sans-serif" font-size="24" text-anchor="middle">旧轮胎</text>
  </svg>
</template>
