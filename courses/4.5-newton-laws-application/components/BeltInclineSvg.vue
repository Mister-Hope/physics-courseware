<template>
  <!-- 4.5 第二课时：倾角 30° 的传送带，带以 v0 沿斜面向上匀速 -->
  <svg viewBox="0 0 420 250" width="100%" style="max-width: 460px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bi-rim" x1="70" y1="210" x2="330" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-glow)" />
        <stop offset="0.5" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" />
      </linearGradient>
      <linearGradient id="bi-belt" x1="70" y1="204" x2="326" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-700)" />
        <stop offset="0.5" stop-color="var(--c-neutral-900)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <radialGradient id="bi-roller" cx="0.36" cy="0.3" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-300)" />
        <stop offset="0.5" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <linearGradient id="bi-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.62" />
        <stop offset="0.48" stop-color="var(--c-velocity)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.42" />
      </linearGradient>
    </defs>
    <line x1="70" y1="210" x2="230" y2="210" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="6 5" />
    <line x1="70" y1="210" x2="330" y2="60" stroke="url(#bi-rim)" stroke-width="18" stroke-linecap="round" />
    <line x1="70" y1="210" x2="330" y2="60" stroke="url(#bi-belt)" stroke-width="13" stroke-linecap="round" />
    <line x1="67.3" y1="205.3" x2="327.3" y2="55.3" stroke="var(--c-accent-light)" stroke-opacity="0.3" stroke-width="1.4" stroke-linecap="round" />
    <g stroke="var(--c-accent-light)" stroke-opacity="0.26" stroke-width="1.5" stroke-linecap="round">
      <line x1="83.1" y1="196.7" x2="88.1" y2="205.3" />
      <line x1="103.9" y1="184.7" x2="108.9" y2="193.3" />
      <line x1="124.7" y1="172.7" x2="129.7" y2="181.3" />
      <line x1="145.5" y1="160.7" x2="150.5" y2="169.3" />
      <line x1="166.3" y1="148.7" x2="171.3" y2="157.3" />
      <line x1="187.1" y1="136.7" x2="192.1" y2="145.3" />
      <line x1="207.9" y1="124.7" x2="212.9" y2="133.3" />
      <line x1="228.7" y1="112.7" x2="233.7" y2="121.3" />
      <line x1="249.5" y1="100.7" x2="254.5" y2="109.3" />
      <line x1="270.3" y1="88.7" x2="275.3" y2="97.3" />
      <line x1="291.1" y1="76.7" x2="296.1" y2="85.3" />
      <line x1="311.9" y1="64.7" x2="316.9" y2="73.3" />
    </g>
    <path d="M 110 210 A 40 40 0 0 0 104.6 190" fill="none" stroke="var(--c-neutral-200)" stroke-width="1.6" stroke-linecap="round" />
    <text x="122" y="205" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text)">θ</text>
    <circle cx="70" cy="210" r="15" fill="url(#bi-roller)" stroke="var(--c-accent-light)" stroke-width="2.4" />
    <circle cx="70" cy="210" r="9.5" fill="none" stroke="var(--c-accent)" stroke-opacity="0.72" stroke-width="1.4" />
    <circle cx="70" cy="210" r="4" fill="var(--c-accent-light)" />
    <circle cx="330" cy="60" r="15" fill="url(#bi-roller)" stroke="var(--c-accent-light)" stroke-width="2.4" />
    <circle cx="330" cy="60" r="9.5" fill="none" stroke="var(--c-accent)" stroke-opacity="0.72" stroke-width="1.4" />
    <circle cx="330" cy="60" r="4" fill="var(--c-accent-light)" />
    <g transform="translate(174 150) rotate(-30)">
      <rect
        x="-30"
        y="-42"
        width="60"
        height="40"
        rx="4"
        fill="url(#bi-block)"
        stroke="var(--c-velocity-light)"
        stroke-width="2.4"
      />
      <line x1="-22" y1="-35" x2="22" y2="-35" stroke="#fff" stroke-opacity="0.34" stroke-width="2" stroke-linecap="round" />
    </g>
    <text x="164" y="140" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text)">m</text>
    <CourseArrow :from="{ x: 246, y: 108 }" :to="{ x: 316, y: 68 }" stroke="var(--c-accent)" :stroke-width="2.4" />
    <text x="300" y="106" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent-light)">
      v<tspan dy="4" font-size="14">0</tspan>
    </text>
  </svg>
</template>
