<template>
  <!-- 第 26 页：斜吊摆绳剪断 —— 小球被斜轻绳吊住、另受水平向左的拉力，斜绳在中点被剪断 -->
  <svg viewBox="0 0 380 320" width="100%" style="max-width: 400px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="src-beam" x1="30" y1="30" x2="330" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="src-rope" x1="210" y1="30" x2="150" y2="220" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.5" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-200)" />
      </linearGradient>
      <radialGradient id="src-ball" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.32" stop-color="var(--c-velocity-light)" />
        <stop offset="0.72" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-velocity) 42%, #020617)" />
      </radialGradient>
      <radialGradient id="src-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="30" y1="30" x2="330" y2="30" stroke="url(#src-beam)" stroke-width="3.4" stroke-linecap="round" />
    <line x1="70" y1="30" x2="56" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="130" y1="30" x2="116" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="190" y1="30" x2="176" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="250" y1="30" x2="236" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="310" y1="30" x2="296" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="210" y1="30" x2="150" y2="220" stroke="url(#src-rope)" stroke-width="2.6" />
    <line x1="210" y1="30" x2="210" y2="190" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="7 5" />
    <path d="M 210 100 A 70 70 0 0 1 188.9 96.8" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <text
      x="197"
      y="110"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15"
      fill="var(--c-text-dim)"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      θ
    </text>
    <line x1="172" y1="117" x2="188" y2="133" stroke="var(--c-force)" stroke-width="2.8" stroke-linecap="round" />
    <line x1="188" y1="117" x2="172" y2="133" stroke="var(--c-force)" stroke-width="2.8" stroke-linecap="round" />
    <CourseArrow :from="{ x: 132, y: 220 }" :to="{ x: 66, y: 220 }" stroke="var(--c-accent)" :stroke-width="3" />
    <text x="93" y="207" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-accent)">F</text>
    <text x="102" y="210" font-family="KaTeX_Math" font-style="italic" font-size="10" fill="var(--c-accent)">T</text>
    <circle cx="150" cy="220" r="30" fill="url(#src-glow)" />
    <circle cx="150" cy="220" r="18" fill="url(#src-ball)" stroke="var(--c-velocity-light)" stroke-width="2.2" />
    <ellipse cx="144" cy="214" rx="4.6" ry="3" fill="var(--c-neutral-50)" opacity="0.42" transform="rotate(-28 144 214)" />
    <text x="150" y="225" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="14" fill="var(--c-text)">m</text>
  </svg>
</template>
