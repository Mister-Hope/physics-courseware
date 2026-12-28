<!-- 4.3 第 4 页：杨氏双缝实验装置；屏上的等间距明暗条纹在第一步点击后出现 -->
<template>
  <svg viewBox="0 0 880 322" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-ds-laser" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.4" stop-color="#1e293b" />
        <stop offset="1" stop-color="#0f172a" />
      </linearGradient>
      <linearGradient id="li-ds-beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f7d78c" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#f7d78c" />
      </linearGradient>
      <linearGradient id="li-ds-slit" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.45" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <linearGradient id="li-ds-screen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.55" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <linearGradient id="li-ds-fan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.18" />
        <stop offset="0.55" stop-color="#f0b95a" stop-opacity="0.075" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.03" />
      </linearGradient>
      <filter id="li-ds-fringe-glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <rect x="18" y="133" width="96" height="52" rx="13" fill="url(#li-ds-laser)" stroke="#e2a846" stroke-width="2.4" />
    <line x1="25" y1="139" x2="107" y2="139" stroke="#f7d78c" stroke-width="1.3" opacity="0.35" />
    <text x="66" y="168" font-size="27" fill="var(--c-text)" text-anchor="middle">激光器</text>
    <ellipse cx="114" cy="159" rx="16" ry="8" fill="#e2a846" opacity="0.18" />
    <line x1="114" y1="159" x2="184" y2="159" stroke="url(#li-ds-beam)" stroke-width="4.4" stroke-linecap="round" />
    <g fill="var(--c-text-dim)" opacity="0.72">
      <rect x="188" y="44" width="12" height="104" rx="3" />
      <rect x="188" y="170" width="12" height="106" rx="3" />
      <rect x="342" y="44" width="12" height="80" rx="3" />
      <rect x="342" y="136" width="12" height="31" rx="2" />
      <rect x="342" y="179" width="12" height="97" rx="3" />
    </g>
    <polygon points="194,150 348,120 696,62 696,256 348,182 194,168" fill="url(#li-ds-fan)" />
    <line x1="200" y1="159" x2="342" y2="130" stroke="var(--c-accent-light)" stroke-width="2.5" opacity="0.72" />
    <line x1="200" y1="159" x2="342" y2="173" stroke="var(--c-accent-light)" stroke-width="2.5" opacity="0.72" />
    <line x1="354" y1="130" x2="696" y2="62" stroke="var(--c-accent-light)" stroke-width="2.3" opacity="0.55" />
    <line x1="354" y1="130" x2="696" y2="256" stroke="var(--c-accent-light)" stroke-width="2.3" opacity="0.55" />
    <line x1="354" y1="173" x2="696" y2="62" stroke="var(--c-accent-light)" stroke-width="2.3" opacity="0.55" />
    <line x1="354" y1="173" x2="696" y2="256" stroke="var(--c-accent-light)" stroke-width="2.3" opacity="0.55" />
    <rect x="696" y="32" width="18" height="244" rx="5" fill="url(#li-ds-screen)" stroke="#94a3b8" stroke-width="2" />
    <g v-if="showPattern">
      <g filter="url(#li-ds-fringe-glow)">
        <rect v-for="bar in bars" :key="bar.k" x="714" :y="bar.y" width="72" height="6.5" rx="3.2" fill="#f7d78c" :opacity="bar.opacity" />
      </g>
    </g>
    <text x="245" y="304" font-size="28" fill="var(--c-text-dim)" text-anchor="middle">单缝</text>
    <text x="348" y="304" font-size="28" fill="var(--c-text-dim)" text-anchor="middle">双缝</text>
    <text x="746" y="304" font-size="28" fill="var(--c-text-dim)" text-anchor="middle">屏</text>
  </svg>
</template>

<script setup lang="ts">
interface Bar {
  k: number;
  y: number;
  opacity: number;
}

defineProps<{ showPattern?: boolean }>();

const bars: Bar[] = Array.from({ length: 13 }, (_, index) => {
  const k = index - 6;
  return { k, y: 154 - k * 18 - 3, opacity: 0.98 - 0.1 * Math.abs(k) };
});
</script>
