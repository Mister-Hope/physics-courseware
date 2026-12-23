<!-- 第 1 页封面装饰：一条向右传播的绳波（正弦）+ 绳上质点 + 抖动端的上下箭头 -->
<template>
  <svg viewBox="0 0 320 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="w31-cov-wave" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a97122" stop-opacity="0.35" />
        <stop offset="0.35" stop-color="#e2a846" />
        <stop offset="0.68" stop-color="#f8dd9f" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.82" />
      </linearGradient>
      <radialGradient id="w31-cov-dot" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <filter id="w31-cov-soft" x="-15%" y="-80%" width="130%" height="260%">
        <feGaussianBlur stdDeviation="4.5" />
      </filter>
    </defs>
    <line x1="20" y1="118" x2="304" y2="118" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.45" />
    <polyline :points="wavePoints" fill="none" stroke="var(--c-accent)" stroke-width="8" stroke-linecap="round" opacity="0.3" filter="url(#w31-cov-soft)" />
    <polyline :points="wavePoints" fill="none" stroke="url(#w31-cov-wave)" stroke-width="3.8" stroke-linecap="round" />
    <polyline :points="highlightPoints" fill="none" stroke="#fff7dc" stroke-width="1.2" stroke-linecap="round" opacity="0.62" />
    <circle v-for="(p, i) in dots" :key="i" :cx="p.x" :cy="p.y" r="7.5" fill="var(--c-physics)" opacity="0.16" />
    <circle v-for="(p, i) in dots" :key="`d${i}`" :cx="p.x" :cy="p.y" r="4.2" fill="url(#w31-cov-dot)" stroke="#0d1220" stroke-width="1.1" />
    <circle v-for="(p, i) in dots" :key="`h${i}`" :cx="p.x - 1.3" :cy="p.y - 1.5" r="1.05" fill="#fff" opacity="0.7" />
    <line x1="34" y1="96" x2="34" y2="140" stroke="var(--c-accent)" stroke-width="6" opacity="0.2" filter="url(#w31-cov-soft)" />
    <line x1="34" y1="96" x2="34" y2="140" stroke="var(--c-accent)" stroke-width="2" opacity="0.95" />
    <path d="M 34 94 l -4.5 7 h 9 z" fill="var(--c-accent)" />
    <path d="M 34 142 l -4.5 -7 h 9 z" fill="var(--c-accent)" />
  </svg>
</template>

<script setup lang="ts">
const x0 = 44;
const x1 = 300;
const axisY = 118;
const amp = 38;
const lambda = 128;

const waveY = (x: number): number => axisY - amp * Math.sin(((x - x0) / lambda) * Math.PI * 2);

const wavePoints = Array.from({ length: 129 }, (_, i) => {
  const x = x0 + ((x1 - x0) * i) / 128;
  return `${x.toFixed(1)},${waveY(x).toFixed(1)}`;
}).join(" ");

const highlightPoints = Array.from({ length: 129 }, (_, i) => {
  const x = x0 + ((x1 - x0) * i) / 128;
  return `${x.toFixed(1)},${(waveY(x) - 1.4).toFixed(1)}`;
}).join(" ");

const dots = [44, 76, 108, 140, 172, 204, 236, 268, 300].map((x) => ({ x, y: waveY(x) }));
</script>
