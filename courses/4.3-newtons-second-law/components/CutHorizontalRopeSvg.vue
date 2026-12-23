<template>
  <!-- 第 22 页：模型 3 —— 斜轻绳吊住小球、水平轻绳拉向左侧墙，水平绳在中点被剪断 -->
  <svg viewBox="0 0 380 320" width="100%" style="max-width: 400px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chr-beam" x1="30" y1="30" x2="330" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="chr-rope" x1="200" y1="30" x2="150" y2="220" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.55" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-200)" />
      </linearGradient>
      <linearGradient id="chr-hrope" x1="132" y1="220" x2="40" y2="220" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.4" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <radialGradient id="chr-ball" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.32" stop-color="var(--c-velocity-light)" />
        <stop offset="0.72" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-velocity) 42%, #020617)" />
      </radialGradient>
      <radialGradient id="chr-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="30" y1="30" x2="330" y2="30" stroke="url(#chr-beam)" stroke-width="3.4" stroke-linecap="round" />
    <line x1="70" y1="30" x2="56" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="130" y1="30" x2="116" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="190" y1="30" x2="176" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="250" y1="30" x2="236" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="310" y1="30" x2="296" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <SurfaceHatch :from="{ x: 40, y: 30 }" :to="{ x: 40, y: 270 }" side="left" color="#64748b" :line-width="2" :thickness="10" :gap="18" />
    <line x1="200" y1="30" x2="150" y2="220" stroke="url(#chr-rope)" stroke-width="2.6" />
    <line x1="200" y1="30" x2="200" y2="200" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="7 5" />
    <path d="M 200 100 A 70 70 0 0 1 182.2 97.7" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <text
      x="189"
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
    <line x1="132" y1="220" x2="40" y2="220" stroke="url(#chr-hrope)" stroke-width="2.6" />
    <line x1="78" y1="212" x2="94" y2="228" stroke="var(--c-force)" stroke-width="2.8" stroke-linecap="round" />
    <line x1="94" y1="212" x2="78" y2="228" stroke="var(--c-force)" stroke-width="2.8" stroke-linecap="round" />
    <circle cx="150" cy="220" r="30" fill="url(#chr-glow)" />
    <circle cx="150" cy="220" r="18" fill="url(#chr-ball)" stroke="var(--c-velocity-light)" stroke-width="2.2" />
    <ellipse cx="144" cy="214" rx="4.6" ry="3" fill="var(--c-neutral-50)" opacity="0.42" transform="rotate(-28 144 214)" />
    <text x="150" y="225" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="14" fill="var(--c-text)">m</text>
  </svg>
</template>
