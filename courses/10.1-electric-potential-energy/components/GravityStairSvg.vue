<!-- 第 3 页重力类比图：同一物体沿两条不同路径由 A 到 B，高度差都是 h -->
<template>
  <svg
    viewBox="0 0 440 240"
    width="440"
    height="240"
    xmlns="http://www.w3.org/2000/svg"
    font-family="Inter, system-ui, sans-serif"
    role="img"
    aria-label="同一物体由 A 到 B 的两条路径，起点与终点的高度差都是 h"
  >
    <defs>
      <linearGradient id="gs-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.5" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent-glow)" stop-opacity="0.75" />
      </linearGradient>
      <linearGradient id="gs-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.08" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="gs-shadow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-neutral-900)" stop-opacity="0.55" />
        <stop offset="1" stop-color="var(--c-neutral-900)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="80" y="58" width="290" height="127" fill="url(#gs-wash)" />
    <path d="M 80 58 L 80 185 L 370 185" fill="none" stroke="var(--c-neutral-300)" stroke-width="8" opacity="0.07" />
    <path d="M 80 58 L 370 58 L 370 185" fill="none" stroke="var(--c-neutral-300)" stroke-width="8" opacity="0.07" />
    <path d="M 80 58 L 80 185 L 370 185" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-dasharray="8 6" opacity="0.8" />
    <path d="M 80 58 L 370 58 L 370 185" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-dasharray="8 6" opacity="0.8" />
    <path
      d="M 78 118 L 82 130 L 86 118"
      fill="none"
      stroke="var(--c-neutral-300)"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.8"
    />
    <path
      d="M 206 53 L 218 58 L 206 63"
      fill="none"
      stroke="var(--c-neutral-300)"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.8"
    />
    <SurfaceHatch
      :from="{ x: 44, y: 185 }"
      :to="{ x: 404, y: 185 }"
      side="below"
      :thickness="14"
      :gap="22"
      color="var(--c-neutral-500)"
      :line-width="1.8"
      :hatch-width="1"
    />
    <line x1="42" y1="70" x2="42" y2="181" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="4 4" />
    <line x1="34" y1="58" x2="50" y2="58" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <line x1="34" y1="185" x2="50" y2="185" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <path d="M 38 62 L 42 56 L 46 62 M 38 181 L 42 187 L 46 181" fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-linecap="round" />
    <text x="28" y="126" text-anchor="end" fill="var(--c-text-dim)" font-size="21" font-family="KaTeX_Math" font-style="italic">h</text>
    <ellipse cx="80" cy="70" rx="22" ry="7" fill="url(#gs-shadow)" opacity="0.35" />
    <rect x="68" y="46" width="24" height="24" rx="5" fill="url(#gs-block)" stroke="var(--c-accent-light)" stroke-width="1.4" />
    <rect x="72" y="50" width="15" height="4" rx="2" fill="var(--c-neutral-50)" opacity="0.4" />
    <CourseArrow :from="{ x: 80, y: 58 }" :to="{ x: 80, y: 116 }" stroke="var(--c-force)" stroke-width="2.6" />
    <text
      x="98"
      y="92"
      fill="var(--c-force)"
      font-size="18"
      font-family="KaTeX_Math"
      font-style="italic"
      stroke="var(--c-bg)"
      stroke-width="3"
      paint-order="stroke"
    >
      mg
    </text>
    <text x="56" y="42" text-anchor="end" fill="var(--c-accent)" font-size="20" font-family="KaTeX_Math" font-style="italic">A</text>
    <circle cx="370" cy="185" r="8" fill="var(--c-accent)" opacity="0.18" />
    <circle cx="370" cy="185" r="5" fill="var(--c-accent)" />
    <text x="384" y="202" fill="var(--c-accent)" font-size="20" font-family="KaTeX_Math" font-style="italic">B</text>
  </svg>
</template>
