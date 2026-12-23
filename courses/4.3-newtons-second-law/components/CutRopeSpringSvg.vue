<template>
  <!-- 第 21 页：模型 2 —— 天花板下 A（m）与 B（2m）之间是轻弹簧，上端轻绳在中点被剪断 -->
  <svg viewBox="0 0 360 320" width="100%" style="max-width: 400px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="crs-beam" x1="30" y1="30" x2="330" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="crs-rope" x1="180" y1="30" x2="180" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="1" stop-color="var(--c-neutral-300)" />
      </linearGradient>
      <linearGradient id="crs-spring" x1="180" y1="128" x2="180" y2="218" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-physics-light)" />
        <stop offset="0.5" stop-color="var(--c-physics)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-physics) 55%, #020617)" />
      </linearGradient>
      <radialGradient id="crs-ballA" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.32" stop-color="var(--c-velocity-light)" />
        <stop offset="0.72" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-velocity) 42%, #020617)" />
      </radialGradient>
      <radialGradient id="crs-ballB" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.32" stop-color="var(--c-physics-light)" />
        <stop offset="0.7" stop-color="var(--c-physics)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-physics) 42%, #020617)" />
      </radialGradient>
      <radialGradient id="crs-glowA" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-velocity)" stop-opacity="0.38" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="crs-glowB" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-physics)" stop-opacity="0.36" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="30" y1="30" x2="330" y2="30" stroke="url(#crs-beam)" stroke-width="3.4" stroke-linecap="round" />
    <line x1="70" y1="30" x2="56" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="130" y1="30" x2="116" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="190" y1="30" x2="176" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="250" y1="30" x2="236" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="310" y1="30" x2="296" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="180" y1="30" x2="180" y2="92" stroke="url(#crs-rope)" stroke-width="2.4" />
    <path
      d="M 180 128 L 180 140 L 168 146 L 192 158 L 168 170 L 192 182 L 168 194 L 192 206 L 180 212 L 180 218"
      fill="none"
      stroke="url(#crs-spring)"
      stroke-width="2.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M 180 128 L 180 140 L 168 146 L 192 158 L 168 170 L 192 182 L 168 194 L 192 206 L 180 212 L 180 218"
      fill="none"
      stroke="var(--c-neutral-50)"
      stroke-width="0.9"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.34"
      transform="translate(-0.7,-0.9)"
    />
    <circle cx="180" cy="110" r="31" fill="url(#crs-glowA)" />
    <circle cx="180" cy="240" r="38" fill="url(#crs-glowB)" />
    <circle cx="180" cy="110" r="18" fill="url(#crs-ballA)" stroke="var(--c-velocity)" stroke-width="2.2" />
    <circle cx="180" cy="240" r="22" fill="url(#crs-ballB)" stroke="var(--c-physics)" stroke-width="2.2" />
    <ellipse cx="174" cy="102.5" rx="4.8" ry="3" fill="var(--c-neutral-50)" opacity="0.4" transform="rotate(-28 174 102.5)" />
    <ellipse cx="173" cy="231" rx="6" ry="3.8" fill="var(--c-neutral-50)" opacity="0.4" transform="rotate(-28 173 231)" />
    <text x="200" y="178" font-size="13" fill="var(--c-physics)">弹簧</text>
    <text x="152" y="117" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">A</text>
    <text x="148" y="247" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">B</text>
    <text x="180" y="115" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="14" fill="var(--c-text)">m</text>
    <text x="180" y="246" text-anchor="middle" font-size="14" fill="var(--c-text)">
      <tspan font-family="KaTeX_Main">2</tspan>
      <tspan font-family="KaTeX_Math" font-style="italic">m</tspan>
    </text>
    <line x1="172" y1="53" x2="188" y2="69" stroke="var(--c-force)" stroke-width="2.6" />
    <line x1="188" y1="53" x2="172" y2="69" stroke="var(--c-force)" stroke-width="2.6" />
  </svg>
</template>
