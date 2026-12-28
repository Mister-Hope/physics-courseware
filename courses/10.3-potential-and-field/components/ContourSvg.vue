<template>
  <!-- 第 12 页：小山坡的等高线，右侧间距小＝地势陡（类比等势线密＝电场强度大） -->
  <svg viewBox="0 0 520 320" width="520" height="320" font-family="Inter, system-ui, sans-serif">
    <defs>
      <linearGradient id="ct-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.9" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.2" />
      </linearGradient>
      <radialGradient id="ct-canvas" cx="0.5" cy="0.45" r="0.7">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.06" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ct-node" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.4" stop-color="var(--c-neutral-200)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-neutral-200)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect
      x="20"
      y="26"
      width="480"
      height="268"
      rx="10"
      fill="var(--c-neutral-500)"
      fill-opacity="0.06"
      stroke="var(--c-neutral-500)"
      stroke-opacity="0.2"
      stroke-width="1"
    />
    <rect x="20" y="26" width="480" height="268" rx="10" fill="url(#ct-canvas)" />
    <ellipse cx="210" cy="160" rx="170" ry="110" fill="url(#ct-fill)" fill-opacity="0.06" stroke="var(--c-physics)" stroke-width="1.6" stroke-opacity="0.8" />
    <ellipse cx="228" cy="160" rx="128" ry="80" fill="url(#ct-fill)" fill-opacity="0.09" stroke="var(--c-physics)" stroke-width="1.6" stroke-opacity="0.85" />
    <ellipse cx="247" cy="160" rx="87" ry="54" fill="url(#ct-fill)" fill-opacity="0.12" stroke="var(--c-physics)" stroke-width="1.6" stroke-opacity="0.9" />
    <ellipse cx="264" cy="160" rx="50" ry="31" fill="url(#ct-fill)" fill-opacity="0.16" stroke="var(--c-physics)" stroke-width="1.6" stroke-opacity="0.95" />
    <ellipse cx="276" cy="160" rx="20" ry="12" fill="url(#ct-fill)" fill-opacity="0.22" stroke="var(--c-physics)" stroke-width="1.8" />
    <text x="48" y="164" fill="var(--c-accent-light)" font-size="15" font-family="KaTeX_Main">40</text>
    <text x="108" y="164" fill="var(--c-accent-light)" font-size="15" font-family="KaTeX_Main">60</text>
    <text x="168" y="164" fill="var(--c-accent-light)" font-size="15" font-family="KaTeX_Main">80</text>
    <text x="222" y="164" fill="var(--c-accent-light)" font-size="15" font-family="KaTeX_Main">100</text>
    <text x="276" y="164" text-anchor="middle" fill="var(--c-accent-light)" font-size="15" font-family="KaTeX_Main">120</text>
    <circle cx="90" cy="160" r="13" fill="url(#ct-node)" />
    <circle cx="90" cy="160" r="5" fill="var(--c-neutral-200)" />
    <text x="90" y="144" text-anchor="middle" fill="var(--c-neutral-200)" font-size="16" font-style="italic" font-family="KaTeX_Math">a</text>
    <circle cx="322" cy="160" r="13" fill="url(#ct-node)" />
    <circle cx="322" cy="160" r="5" fill="var(--c-neutral-200)" />
    <text x="322" y="144" text-anchor="middle" fill="var(--c-neutral-200)" font-size="16" font-style="italic" font-family="KaTeX_Math">b</text>
  </svg>
</template>
