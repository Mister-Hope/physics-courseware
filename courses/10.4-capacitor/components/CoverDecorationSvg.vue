<script setup lang="ts">
/** 封面 / 章节页右下角装饰图：平行板电容器示意 */
const { width = 300 } = defineProps<{ width?: number }>();
</script>

<template>
  <svg viewBox="0 0 200 140" :width="width" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cov-cap-plate" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0.45" />
        <stop offset="100%" stop-color="currentColor" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient id="cov-cap-field" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.1" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </linearGradient>
    </defs>
    <rect x="88" y="12" width="24" height="96" rx="4" fill="url(#cov-cap-field)" />
    <line x1="30" y1="60" x2="85" y2="60" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    <rect x="85" y="8" width="10" height="104" rx="5" fill="none" stroke="currentColor" stroke-width="12" opacity="0.1" />
    <rect x="85" y="8" width="10" height="104" rx="5" fill="url(#cov-cap-plate)" stroke="currentColor" stroke-width="3" />
    <line x1="87.2" y1="14" x2="87.2" y2="106" stroke="var(--c-neutral-50)" stroke-width="1.6" opacity="0.28" stroke-linecap="round" />
    <rect x="105" y="8" width="10" height="104" rx="5" fill="none" stroke="currentColor" stroke-width="12" opacity="0.1" />
    <rect x="105" y="8" width="10" height="104" rx="5" fill="url(#cov-cap-plate)" stroke="currentColor" stroke-width="3" />
    <line x1="107.2" y1="14" x2="107.2" y2="106" stroke="var(--c-neutral-50)" stroke-width="1.6" opacity="0.28" stroke-linecap="round" />
    <line x1="115" y1="60" x2="170" y2="60" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    <line x1="50" y1="20" x2="50" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.35" />
    <line x1="150" y1="20" x2="150" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.35" />
    <text x="100" y="134" text-anchor="middle" style="font-size: 13px" fill="var(--c-text-dim)" opacity="0.7">平行板电容器</text>
  </svg>
</template>
