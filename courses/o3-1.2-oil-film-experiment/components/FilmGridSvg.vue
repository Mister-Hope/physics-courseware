<!-- 第 7 页：玻璃板上的坐标方格与油膜轮廓（示意，实际数得约 2000 格）。 -->
<template>
  <svg viewBox="0 0 510 510" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <pattern id="fg-minor" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M10 0 V10 M0 10 H10" stroke="var(--c-neutral-300)" stroke-opacity="0.28" stroke-width="0.6" />
      </pattern>
      <pattern id="fg-major" width="50" height="50" patternUnits="userSpaceOnUse">
        <path d="M50 0 V50 M0 50 H50" stroke="var(--c-neutral-300)" stroke-opacity="0.5" stroke-width="1.2" />
      </pattern>
      <radialGradient id="fg-film" cx="42%" cy="36%" r="64%">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.36" />
        <stop offset="55%" stop-color="#e2a846" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.1" />
      </radialGradient>
      <linearGradient id="fg-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#103055" />
        <stop offset="100%" stop-color="#081b31" />
      </linearGradient>
    </defs>
    <rect x="25" y="25" width="450" height="450" rx="5" fill="url(#fg-glass)" stroke="var(--c-neutral-300)" stroke-opacity="0.7" stroke-width="1.6" />
    <rect x="25" y="25" width="450" height="450" rx="5" fill="url(#fg-minor)" />
    <rect x="25" y="25" width="450" height="450" rx="5" fill="url(#fg-major)" />
    <path
      d="M250 62 C 314 60 372 96 402 140 C 432 184 444 240 420 290 C 396 340 350 386 298 400 C 246 414 190 402 148 372 C 106 342 76 286 72 232 C 68 178 94 124 140 94 C 172 73 210 64 250 62 Z"
      fill="url(#fg-film)"
    />
    <path
      d="M250 62 C 314 60 372 96 402 140 C 432 184 444 240 420 290 C 396 340 350 386 298 400 C 246 414 190 402 148 372 C 106 342 76 286 72 232 C 68 178 94 124 140 94 C 172 73 210 64 250 62 Z"
      stroke="var(--c-accent)"
      stroke-width="5"
      stroke-opacity="0.2"
    />
    <path
      d="M250 62 C 314 60 372 96 402 140 C 432 184 444 240 420 290 C 396 340 350 386 298 400 C 246 414 190 402 148 372 C 106 342 76 286 72 232 C 68 178 94 124 140 94 C 172 73 210 64 250 62 Z"
      stroke="var(--c-accent)"
      stroke-width="2.2"
    />
    <path d="M156 150 C 190 106 246 88 296 96" stroke="#ffffff" stroke-opacity="0.25" stroke-width="4" stroke-linecap="round" />
    <rect x="170" y="208" width="160" height="76" rx="12" fill="#0b1b30" fill-opacity="0.72" />
    <text x="250" y="242" fill="var(--c-accent-light)" font-size="20" text-anchor="middle">油膜轮廓</text>
    <text x="250" y="266" fill="var(--c-text-dim)" font-size="16" text-anchor="middle">数得约 2000 格</text>
    <g stroke="var(--c-neutral-300)" stroke-width="1.2">
      <line x1="25" y1="490" x2="35" y2="490" />
      <line x1="25" y1="486" x2="25" y2="494" />
      <line x1="35" y1="486" x2="35" y2="494" />
    </g>
    <text x="44" y="495" fill="var(--c-text-dim)" font-size="16">1 <tspan font-family="KaTeX_Main">cm</tspan></text>
  </svg>
</template>
