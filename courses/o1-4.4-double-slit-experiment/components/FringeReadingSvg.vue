<!-- 第 5 页：屏上干涉条纹与多间隔测量；step 1 标第 1 条，2 标第 6 条与 a，3 标相邻 Δx -->
<template>
  <svg class="fr-svg" viewBox="0 0 760 260" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="fr-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#17243d" />
        <stop offset="1" stop-color="#0d1628" />
      </linearGradient>
      <linearGradient id="fr-rule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.28" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.28" />
      </linearGradient>
      <filter id="fr-bar-glow" x="-100%" y="-20%" width="300%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <rect x="34" y="44" width="692" height="112" rx="12" fill="url(#fr-glass)" stroke="var(--c-border)" stroke-width="1.8" />
    <line x1="54" y1="50" x2="706" y2="50" stroke="#e2a846" stroke-width="1.4" opacity="0.24" />
    <g v-for="bar in bars" :key="bar.k" filter="url(#fr-bar-glow)">
      <rect :x="bar.x - 8" y="54" width="16" height="92" rx="4" fill="var(--c-accent)" :opacity="bar.edge ? 0.48 : 0.95" />
      <rect :x="bar.x - 2" y="54" width="4" height="92" rx="2" fill="var(--c-accent-light)" :opacity="bar.edge ? 0.26 : 0.64" />
    </g>

    <!-- 第 1 条标记与第 6 条标记常驻占位，点击只显隐 -->
    <g class="fr-mark" :style="{ visibility: step >= 1 ? 'visible' : 'hidden' }">
      <line x1="78" y1="28" x2="78" y2="174" stroke="var(--c-text)" stroke-width="2" stroke-dasharray="7 6" />
      <rect x="37" y="12" width="82" height="27" rx="13" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="1.3" />
      <text x="78" y="31" text-anchor="middle" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="21" font-weight="600" fill="var(--c-text)">
        第 1 条
      </text>
    </g>
    <g class="fr-mark" :style="{ visibility: step >= 2 ? 'visible' : 'hidden' }">
      <line x1="398" y1="28" x2="398" y2="174" stroke="var(--c-text)" stroke-width="2" stroke-dasharray="7 6" />
      <rect x="357" y="12" width="82" height="27" rx="13" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="1.3" />
      <text x="398" y="31" text-anchor="middle" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="21" font-weight="600" fill="var(--c-text)">
        第 6 条
      </text>
      <line x1="78" y1="188" x2="398" y2="188" stroke="var(--c-accent)" stroke-width="2.4" />
      <line x1="78" y1="178" x2="78" y2="198" stroke="var(--c-accent)" stroke-width="2.4" />
      <line x1="398" y1="178" x2="398" y2="198" stroke="var(--c-accent)" stroke-width="2.4" />
      <text x="238" y="223" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="34" fill="var(--c-accent-light)">a</text>
    </g>
    <g class="fr-mark" :style="{ visibility: step >= 3 ? 'visible' : 'hidden' }">
      <line x1="78" y1="236" x2="142" y2="236" stroke="var(--c-physics-light)" stroke-width="2.4" />
      <line x1="78" y1="227" x2="78" y2="245" stroke="var(--c-physics-light)" stroke-width="2.4" />
      <line x1="142" y1="227" x2="142" y2="245" stroke="var(--c-physics-light)" stroke-width="2.4" />
      <text x="110" y="256" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="28" fill="var(--c-physics-light)">Δx</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
interface Props {
  step?: number;
}

const { step = 0 } = defineProps<Props>();

const bars = Array.from({ length: 11 }, (_, index) => {
  const k = index - 5;
  return { k, x: 78 + index * 64, edge: Math.abs(k) >= 4 };
});
</script>

<style scoped>
.fr-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
