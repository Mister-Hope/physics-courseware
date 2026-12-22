<script setup lang="ts">
// 薄片导热辨析题：干净题目图，只画薄片、热源 O 和等距的 x₁、y₁ 测温点。
</script>

<template>
  <svg viewBox="0 0 420 290" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="plate-sensor-heat">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.5" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="34" y="38" width="352" height="214" rx="18" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="2" />
    <circle cx="210" cy="168" r="58" fill="url(#plate-sensor-heat)" />
    <line x1="210" y1="168" x2="318" y2="168" stroke="var(--c-line)" stroke-width="1.6" stroke-dasharray="5 5" />
    <line x1="210" y1="168" x2="210" y2="60" stroke="var(--c-line)" stroke-width="1.6" stroke-dasharray="5 5" />
    <circle cx="210" cy="168" r="7" fill="var(--c-accent)" stroke="var(--c-bg)" stroke-width="2" />
    <text x="195" y="192" text-anchor="end" font-size="22" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">O</text>
    <text x="226" y="154" font-size="16" fill="var(--c-text-dim)">针状热源</text>
    <rect x="308" y="158" width="20" height="20" rx="4" fill="var(--c-sky)" stroke="var(--c-bg)" stroke-width="2" />
    <text x="322" y="205" text-anchor="middle" font-size="22" font-family="KaTeX_Math" font-style="italic" fill="var(--c-sky)">
      x<tspan baseline-shift="sub" font-size="15">1</tspan>
    </text>
    <rect x="200" y="50" width="20" height="20" rx="4" fill="var(--c-velocity)" stroke="var(--c-bg)" stroke-width="2" />
    <text x="238" y="68" font-size="22" font-family="KaTeX_Math" font-style="italic" fill="var(--c-velocity)">
      y<tspan baseline-shift="sub" font-size="15">1</tspan>
    </text>
    <text x="308" y="148" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">测温元件</text>
  </svg>
</template>
