<!-- 第 10 页：匀强电场中，正的试探电荷沿电场线方向由 A 移向 O -->
<template>
  <svg
    viewBox="0 0 440 210"
    width="440"
    height="210"
    xmlns="http://www.w3.org/2000/svg"
    font-family="Inter, system-ui, sans-serif"
    role="img"
    aria-label="匀强电场中正电荷沿电场线方向由 A 点移向 O 点，静电力做正功"
  >
    <defs>
      <linearGradient id="flp-wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.02" />
      </linearGradient>
      <radialGradient id="flp-charge" cx="0.32" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.34" stop-color="var(--c-force)" />
        <stop offset="1" stop-color="var(--c-danger)" />
      </radialGradient>
      <radialGradient id="flp-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.5" stop-color="var(--c-force)" stop-opacity="0.38" />
        <stop offset="1" stop-color="var(--c-force)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="flp-target" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="44" y="32" width="356" height="146" rx="12" fill="url(#flp-wash)" />
    <CourseArrow v-for="y in [48, 105, 162]" :key="y" :from="{ x: 44, y }" :to="{ x: 400, y }" stroke="var(--c-field)" stroke-width="1.5" opacity="0.5" />
    <text x="412" y="40" text-anchor="end" fill="var(--c-accent)" font-size="19" font-style="italic" font-family="KaTeX_Math">E</text>
    <circle cx="105" cy="105" r="26" fill="url(#flp-halo)" />
    <circle cx="105" cy="105" r="10" fill="url(#flp-charge)" stroke="var(--c-force)" stroke-width="1.6" />
    <ellipse cx="101.6" cy="100.8" rx="3.4" ry="2.2" fill="var(--c-neutral-50)" opacity="0.6" transform="rotate(-28 102 101)" />
    <path d="M 99 105 H 111 M 105 99 V 111" stroke="var(--c-neutral-900)" stroke-width="1.8" stroke-linecap="round" opacity="0.75" />
    <line x1="105" y1="105" x2="166" y2="105" stroke="var(--c-force)" stroke-width="9" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 105, y: 105 }" :to="{ x: 180, y: 105 }" stroke="var(--c-force)" stroke-width="3" />
    <text
      x="144"
      y="91"
      text-anchor="middle"
      fill="var(--c-force)"
      font-size="19"
      font-family="KaTeX_Math"
      font-style="italic"
      stroke="var(--c-bg)"
      stroke-width="3"
      paint-order="stroke"
    >
      F
    </text>
    <circle cx="330" cy="105" r="15" fill="url(#flp-target)" />
    <circle cx="330" cy="105" r="5" fill="none" stroke="var(--c-accent)" stroke-width="2" />
    <text x="105" y="134" text-anchor="middle" fill="var(--c-accent)" font-size="20" font-family="KaTeX_Math" font-style="italic">A</text>
    <text x="330" y="134" text-anchor="middle" fill="var(--c-accent)" font-size="20" font-family="KaTeX_Math" font-style="italic">O</text>
  </svg>
</template>
