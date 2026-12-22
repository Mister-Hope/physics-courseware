<!-- 2.5 液体 P7、P9：浸润/不浸润的液滴形状与管中液面弯曲 -->
<script setup lang="ts">
const { mode = "drops", step = 0 } = defineProps<{ mode?: "drops" | "meniscus"; step?: number }>();
</script>

<template>
  <svg v-if="mode === 'drops'" viewBox="0 0 440 230" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="20" y="150" width="185" height="12" rx="3" fill="var(--c-neutral-600)" />
    <rect x="235" y="150" width="185" height="12" rx="3" fill="var(--c-neutral-600)" />
    <path d="M 52 150 C 54 122 80 110 112 110 C 144 110 172 124 172 150 Z" fill="rgba(96,165,250,0.34)" stroke="var(--c-velocity)" stroke-width="2.2" />
    <path d="M 328 150 C 298 150 288 98 328 70 C 368 98 358 150 328 150 Z" fill="rgba(96,165,250,0.34)" stroke="var(--c-velocity)" stroke-width="2.2" />
    <path d="M 304 112 Q 311 94 324 84" fill="none" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" opacity="0.8" />
    <text x="112" y="192" font-size="16" fill="var(--c-text-dim)" text-anchor="middle">洁净玻璃板</text>
    <text x="328" y="192" font-size="16" fill="var(--c-text-dim)" text-anchor="middle">涂蜡玻璃板</text>
    <g v-if="step >= 1">
      <text x="112" y="36" font-size="16" fill="var(--c-accent)" text-anchor="middle">水扩散、附着在玻璃上</text>
    </g>
    <g v-if="step >= 2">
      <text x="328" y="36" font-size="16" fill="var(--c-accent)" text-anchor="middle">水不附着，聚成水珠</text>
    </g>
  </svg>

  <svg v-else viewBox="0 0 440 246" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g stroke="var(--c-neutral-300)" stroke-width="3" fill="none">
      <line x1="100" y1="58" x2="100" y2="202" />
      <line x1="210" y1="58" x2="210" y2="202" />
      <line x1="250" y1="58" x2="250" y2="202" />
      <line x1="360" y1="58" x2="360" y2="202" />
    </g>
    <rect x="100" y="40" width="110" height="18" fill="rgba(226,168,70,0.10)" />
    <rect x="250" y="40" width="110" height="18" fill="rgba(226,168,70,0.10)" />
    <path d="M 101.5 94 Q 155 122 208.5 94 L 208.5 200 L 101.5 200 Z" fill="rgba(96,165,250,0.30)" stroke="var(--c-velocity)" stroke-width="1.8" />
    <path d="M 251.5 120 Q 305 90 358.5 120 L 358.5 200 L 251.5 200 Z" fill="rgba(96,165,250,0.30)" stroke="var(--c-velocity)" stroke-width="1.8" />
    <rect x="100" y="40" width="110" height="18" fill="rgba(226,168,70,0.31)" stroke="var(--c-accent)" stroke-width="1.6" />
    <rect x="250" y="40" width="110" height="18" fill="rgba(226,168,70,0.31)" stroke="var(--c-accent)" stroke-width="1.6" />
    <text x="155" y="64" font-size="15" fill="var(--c-text)" text-anchor="middle">水 · 玻璃</text>
    <text x="305" y="64" font-size="15" fill="var(--c-text)" text-anchor="middle">水银 · 玻璃</text>

    <g v-if="step >= 1">
      <text x="155" y="226" font-size="16" fill="var(--c-accent)" text-anchor="middle">浸润：液面向上弯</text>
    </g>
    <g v-if="step >= 2">
      <text x="305" y="226" font-size="16" fill="var(--c-accent)" text-anchor="middle">不浸润：液面向下弯</text>
    </g>
  </svg>
</template>
