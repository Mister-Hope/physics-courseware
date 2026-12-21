<!-- 第 4 页：摆长 = 悬点到球心的距离；右侧放大球，标出直径 d 与半径 r -->
<template>
  <svg viewBox="0 0 560 360" role="img" aria-label="摆长的测量：悬点到球心的距离">
    <!-- 天花板与悬点 -->
    <rect x="110" y="14" width="120" height="12" rx="3" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="1.4" />
    <circle cx="170" cy="30" r="4.5" fill="var(--c-text-dim)" />
    <text x="196" y="26" font-size="20" fill="var(--c-text-dim)">悬点</text>
    <!-- 摆线与摆球 -->
    <line x1="170" y1="30" x2="170" y2="240" stroke="var(--c-text)" stroke-width="1.8" />
    <circle cx="170" cy="262" r="26" fill="var(--c-accent)" opacity="0.12" />
    <circle cx="170" cy="262" r="22" fill="var(--c-accent)" stroke="var(--c-accent-glow)" stroke-width="1.2" />
    <circle cx="170" cy="262" r="3.4" fill="var(--c-bg)" />
    <text x="200" y="268" font-size="20" fill="var(--c-text-dim)">球心</text>
    <!-- 摆长 l 的尺寸线 -->
    <line x1="90" y1="30" x2="90" y2="262" stroke="var(--c-accent)" stroke-width="2" />
    <path d="M 90 30 L 84 46 L 96 46 Z" fill="var(--c-accent)" />
    <path d="M 90 262 L 84 246 L 96 246 Z" fill="var(--c-accent)" />
    <line x1="90" y1="30" x2="170" y2="30" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.5" />
    <line x1="90" y1="262" x2="148" y2="262" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.5" />
    <text x="62" y="158" font-family="KaTeX_Math" font-style="italic" font-size="26" fill="var(--c-accent)">l</text>
    <!-- 右侧放大的小球：直径 d、半径 r -->
    <circle cx="430" cy="180" r="76" fill="var(--c-accent)" opacity="0.16" />
    <circle cx="430" cy="180" r="76" fill="none" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.85" />
    <circle cx="430" cy="180" r="4" fill="var(--c-text)" />
    <line x1="354" y1="180" x2="506" y2="180" stroke="var(--c-accent-2)" stroke-width="1.8" stroke-dasharray="6 5" />
    <text x="430" y="160" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent-2)" text-anchor="middle">d</text>
    <line x1="430" y1="180" x2="484" y2="126" stroke="var(--c-accent-2)" stroke-width="2" />
    <text x="494" y="120" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent-2)">r</text>
    <text x="430" y="306" font-size="20" fill="var(--c-text-dim)" text-anchor="middle">小球放大</text>
  </svg>
</template>
