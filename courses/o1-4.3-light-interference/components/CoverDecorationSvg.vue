<!-- 封面装饰：双缝挡板 + 屏上的明暗相间干涉条纹 -->
<template>
  <svg viewBox="0 0 320 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-cd-wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-neutral-700)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="li-cd-bar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.45" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="li-cd-center" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff6d8" />
        <stop offset="0.42" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" />
      </linearGradient>
      <filter id="li-cd-glow" x="-30%" y="-12%" width="160%" height="124%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <filter id="li-cd-slit" x="-200%" y="-80%" width="500%" height="260%">
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
    </defs>
    <g filter="url(#li-cd-glow)" opacity="0.5">
      <rect v-for="bar in bars" :key="bar.i" :x="160 + bar.i * 15" y="34" width="8" height="122" rx="3" :fill="bar.color" :opacity="bar.opacity" />
    </g>
    <rect x="86" y="28" width="6" height="134" rx="2" fill="url(#li-cd-wall)" opacity="0.8" />
    <rect x="86" y="80" width="6" height="14" fill="var(--c-bg, #0b1020)" />
    <rect x="86" y="106" width="6" height="14" fill="var(--c-bg, #0b1020)" />
    <g fill="var(--c-accent-light)" opacity="0.55" filter="url(#li-cd-slit)">
      <rect x="88" y="80" width="2.5" height="14" />
      <rect x="88" y="106" width="2.5" height="14" />
    </g>
    <g filter="url(#li-cd-slit)" opacity="0.32">
      <line x1="18" y1="87" x2="86" y2="87" stroke="var(--c-accent)" stroke-width="4" />
      <line x1="18" y1="113" x2="86" y2="113" stroke="var(--c-accent)" stroke-width="4" />
    </g>
    <line x1="18" y1="87" x2="86" y2="87" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.8" />
    <line x1="18" y1="113" x2="86" y2="113" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.8" />
    <text x="16" y="78" font-size="11" fill="var(--c-text-dim)">光</text>
    <g v-for="bar in bars" :key="bar.i">
      <rect :x="160 + bar.i * 15" y="34" width="8" height="122" rx="3" :fill="bar.i === 0 ? 'url(#li-cd-center)' : 'url(#li-cd-bar)'" :opacity="bar.opacity" />
    </g>
    <text x="290" y="176" font-size="11" fill="var(--c-text-dim)" text-anchor="end">屏</text>
  </svg>
</template>

<script setup lang="ts">
interface Bar {
  i: number;
  color: string;
  opacity: number;
}

const bars: Bar[] = Array.from({ length: 11 }, (_, k) => {
  const i = k - 5;
  const d = Math.abs(i);
  return {
    i,
    color: d === 0 ? "var(--c-accent-light)" : "var(--c-accent)",
    opacity: 0.22 + 0.72 * Math.max(0, 1 - d / 6),
  };
});
</script>
