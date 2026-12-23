<!-- 第 9 页：铁锤竖直向下击打铁钉；只画题目给出的情境。 -->
<template>
  <svg viewBox="0 0 460 300" width="460" height="300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="铁锤竖直向下击打钉在木板上的铁钉">
    <defs>
      <linearGradient id="hn-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d9a56c" />
        <stop offset="0.45" stop-color="#b47a45" />
        <stop offset="1" stop-color="#7c4a28" />
      </linearGradient>
      <linearGradient id="hn-metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.45" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="hn-handle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3f2b20" />
        <stop offset="0.5" stop-color="#a16207" />
        <stop offset="1" stop-color="#3f2b20" />
      </linearGradient>
      <linearGradient id="hn-iron" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.55" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
    </defs>
    <ellipse cx="230" cy="280" rx="175" ry="8" fill="#000" opacity="0.25" />
    <rect x="55" y="230" width="350" height="48" rx="7" fill="url(#hn-wood)" stroke="var(--c-border-glow)" stroke-width="2" />
    <path d="M 72 242 Q 228 235 388 242 M 82 262 Q 230 268 378 260" fill="none" stroke="#5b3523" stroke-width="1.4" opacity="0.38" />
    <SurfaceHatch :from="{ x: 45, y: 278 }" :to="{ x: 415, y: 278 }" side="below" />
    <rect x="225" y="170" width="10" height="82" fill="url(#hn-metal)" stroke="#475569" stroke-width="0.8" />
    <rect x="208" y="152" width="44" height="18" rx="5" fill="url(#hn-iron)" stroke="#475569" stroke-width="1.2" />
    <path d="M 225 252 L 235 252 L 230 266 Z" fill="url(#hn-iron)" />
    <rect x="214" y="22" width="32" height="94" rx="14" fill="url(#hn-handle)" stroke="var(--c-border-glow)" stroke-width="1.8" />
    <rect x="172" y="106" width="116" height="44" rx="9" fill="url(#hn-metal)" stroke="var(--c-border-glow)" stroke-width="2" />
    <rect x="182" y="113" width="96" height="5" rx="2.5" fill="#fff" opacity="0.32" />
    <line x1="190" y1="127" x2="270" y2="127" stroke="var(--c-neutral-700)" stroke-width="3" stroke-linecap="round" />
    <text x="275" y="52" fill="var(--c-text-dim)" font-family="system-ui, sans-serif" font-size="22">铁锤</text>
    <text x="262" y="228" fill="var(--c-text-dim)" font-family="system-ui, sans-serif" font-size="22">铁钉</text>
  </svg>
</template>
