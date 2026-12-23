<!-- 第 2 页引课图：匀强电场中只受静电力的正电荷由 A 点运动到 B 点，F 沿电场方向 -->
<template>
  <svg
    viewBox="0 0 440 260"
    width="440"
    height="260"
    xmlns="http://www.w3.org/2000/svg"
    font-family="Inter, system-ui, sans-serif"
    role="img"
    aria-label="匀强电场中的正电荷从 A 点运动到 B 点，静电力 F 沿电场方向"
  >
    <defs>
      <linearGradient id="cm-plate-pos" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.55" />
        <stop offset="0.45" stop-color="var(--c-force)" stop-opacity="0.7" />
        <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="cm-plate-neg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.5" />
        <stop offset="0.55" stop-color="var(--c-velocity)" stop-opacity="0.7" />
        <stop offset="1" stop-color="var(--c-neutral-50)" stop-opacity="0.5" />
      </linearGradient>
      <radialGradient id="cm-charge" cx="0.32" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.34" stop-color="var(--c-force)" />
        <stop offset="1" stop-color="var(--c-danger)" />
      </radialGradient>
      <radialGradient id="cm-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.5" stop-color="var(--c-force)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-force)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="cm-field-wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-force)" stop-opacity="0.09" />
        <stop offset="0.5" stop-color="var(--c-field)" stop-opacity="0.05" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.09" />
      </linearGradient>
    </defs>
    <rect x="34" y="46" width="360" height="168" rx="12" fill="url(#cm-field-wash)" />
    <rect x="14" y="36" width="24" height="188" rx="10" fill="var(--c-force)" opacity="0.08" />
    <rect x="402" y="36" width="24" height="188" rx="10" fill="var(--c-velocity)" opacity="0.08" />
    <rect x="22" y="42" width="12" height="176" rx="4" fill="url(#cm-plate-pos)" stroke="var(--c-force)" stroke-width="1.6" />
    <rect x="25" y="52" width="2" height="156" rx="1" fill="var(--c-neutral-50)" opacity="0.45" />
    <text x="28" y="30" text-anchor="middle" fill="var(--c-force)" font-size="20" font-family="KaTeX_Main">+</text>
    <text x="28" y="238" text-anchor="middle" fill="var(--c-force)" font-size="18" font-family="KaTeX_Main">+</text>
    <rect x="406" y="42" width="12" height="176" rx="4" fill="url(#cm-plate-neg)" stroke="var(--c-velocity)" stroke-width="1.6" />
    <rect x="409" y="52" width="2" height="156" rx="1" fill="var(--c-neutral-50)" opacity="0.35" />
    <text x="412" y="30" text-anchor="middle" fill="var(--c-velocity)" font-size="20" font-family="KaTeX_Main">−</text>
    <text x="412" y="238" text-anchor="middle" fill="var(--c-velocity)" font-size="18" font-family="KaTeX_Main">−</text>
    <CourseArrow v-for="y in [62, 120, 178]" :key="y" :from="{ x: 46, y }" :to="{ x: 396, y }" stroke="var(--c-field)" stroke-width="1.5" opacity="0.55" />
    <text x="220" y="50" text-anchor="middle" fill="var(--c-accent)" font-size="19" font-style="italic" font-family="KaTeX_Math">E</text>
    <path d="M 105 186 C 110 108 210 80 332 80" fill="none" stroke="var(--c-neutral-300)" stroke-width="9" opacity="0.08" />
    <path d="M 105 186 C 110 108 210 80 332 80" fill="none" stroke="var(--c-neutral-300)" stroke-width="2.2" stroke-dasharray="8 6" opacity="0.85" />
    <CourseArrow :from="{ x: 298, y: 84 }" :to="{ x: 338, y: 80 }" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <circle cx="340" cy="80" r="9" fill="var(--c-accent)" opacity="0.16" />
    <circle cx="340" cy="80" r="5" fill="none" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="95" cy="195" r="26" fill="url(#cm-halo)" />
    <circle cx="95" cy="195" r="10" fill="url(#cm-charge)" stroke="var(--c-force)" stroke-width="1.6" />
    <ellipse cx="91.6" cy="190.8" rx="3.4" ry="2.2" fill="var(--c-neutral-50)" opacity="0.6" transform="rotate(-28 92 191)" />
    <path d="M 89 195 H 101 M 95 189 V 201" stroke="var(--c-neutral-900)" stroke-width="1.8" stroke-linecap="round" opacity="0.75" />
    <line x1="95" y1="195" x2="150" y2="195" stroke="var(--c-force)" stroke-width="8" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 95, y: 195 }" :to="{ x: 172, y: 195 }" stroke="var(--c-force)" stroke-width="3" />
    <text
      x="137"
      y="180"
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
    <text x="95" y="226" text-anchor="middle" fill="var(--c-accent)" font-size="20" font-family="KaTeX_Math" font-style="italic">A</text>
    <text x="352" y="74" fill="var(--c-accent)" font-size="20" font-family="KaTeX_Math" font-style="italic">B</text>
    <text x="74" y="200" text-anchor="end" fill="var(--c-force)" font-size="18" font-family="KaTeX_Math" font-style="italic">q</text>
  </svg>
</template>
