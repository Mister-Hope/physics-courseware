<script setup lang="ts">
// 2.5 液体 P11：浸润液体在毛细管中上升时，表面张力沿管壁向上，重力向下。
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 440 280" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <line x1="150" y1="36" x2="150" y2="250" stroke="var(--c-neutral-300)" stroke-width="5" />
    <line x1="290" y1="36" x2="290" y2="250" stroke="var(--c-neutral-300)" stroke-width="5" />
    <path d="M155 112 Q220 150 285 112 L285 244 L155 244 Z" fill="rgba(96,165,250,0.32)" stroke="var(--c-velocity)" stroke-width="2" />
    <path d="M155 112 Q220 150 285 112" fill="none" stroke="#93c5fd" stroke-width="3" />
    <line x1="220" y1="142" x2="220" y2="244" stroke="var(--c-velocity)" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.65" />
    <text x="220" y="26" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">细管中的液柱</text>

    <g v-if="step >= 1">
      <line x1="164" y1="116" x2="164" y2="62" stroke="var(--c-accent)" stroke-width="4" stroke-linecap="round" />
      <polygon points="164,48 155,66 173,66" fill="var(--c-accent)" />
      <line x1="276" y1="116" x2="276" y2="62" stroke="var(--c-accent)" stroke-width="4" stroke-linecap="round" />
      <polygon points="276,48 267,66 285,66" fill="var(--c-accent)" />
      <text x="338" y="76" text-anchor="middle" font-size="16" fill="var(--c-accent)">表面张力</text>
      <text x="338" y="100" text-anchor="middle" font-size="16" fill="var(--c-accent)">沿管壁向上拉</text>
    </g>

    <g v-if="step >= 2">
      <line x1="220" y1="166" x2="220" y2="224" stroke="var(--c-sky)" stroke-width="4" stroke-linecap="round" />
      <polygon points="220,238 210,220 230,220" fill="var(--c-sky)" />
      <text x="72" y="196" text-anchor="middle" font-size="16" fill="var(--c-sky)">重力</text>
      <text x="72" y="220" text-anchor="middle" font-size="16" fill="var(--c-sky)">随液柱升高</text>
      <text x="72" y="244" text-anchor="middle" font-size="16" fill="var(--c-sky)">而增大</text>
    </g>

    <g v-if="step >= 3">
      <rect x="150" y="256" width="140" height="20" rx="10" fill="rgba(226,168,70,0.14)" />
      <text x="220" y="271" text-anchor="middle" font-size="14" fill="var(--c-accent)">向上拉力 = 液柱重力</text>
    </g>
  </svg>
</template>
