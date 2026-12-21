<!-- 第 9 页：铁锤竖直向下击打铁钉；只画题目给出的情境。 -->
<template>
  <svg viewBox="0 0 460 300" width="460" height="300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="铁锤竖直向下击打钉在木板上的铁钉">
    <rect x="55" y="230" width="350" height="48" rx="5" fill="var(--c-surface-solid)" stroke="var(--c-border-glow)" stroke-width="2" />
    <SurfaceHatch :from="{ x: 45, y: 278 }" :to="{ x: 415, y: 278 }" side="below" />
    <rect x="225" y="170" width="10" height="82" fill="var(--c-neutral-500)" />
    <rect x="208" y="152" width="44" height="18" rx="4" fill="var(--c-neutral-500)" />
    <path d="M 225 252 L 235 252 L 230 266 Z" fill="var(--c-neutral-500)" />
    <rect x="214" y="22" width="32" height="94" rx="14" fill="var(--c-neutral-700)" stroke="var(--c-border)" stroke-width="2" />
    <rect x="172" y="106" width="116" height="44" rx="8" fill="var(--c-neutral-500)" stroke="var(--c-border-glow)" stroke-width="2" />
    <line x1="190" y1="127" x2="270" y2="127" stroke="var(--c-neutral-700)" stroke-width="3" stroke-linecap="round" />
    <text x="275" y="52" fill="var(--c-text-dim)" font-family="system-ui, sans-serif" font-size="22">铁锤</text>
    <text x="262" y="228" fill="var(--c-text-dim)" font-family="system-ui, sans-serif" font-size="22">铁钉</text>
  </svg>
</template>
