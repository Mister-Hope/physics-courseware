<!-- 4.3 第 5 页：屏上 P0、P1、P2 三点；点的位置由几何路程差精确求解，路程差为 0、λ/2、λ -->
<template>
  <svg viewBox="0 0 740 350" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-pd-bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.55" stop-color="var(--c-neutral-700)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="li-pd-screen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.45" stop-color="var(--c-neutral-700)" />
        <stop offset="1" stop-color="var(--c-neutral-900)" />
      </linearGradient>
      <filter id="li-pd-glow" x="-30%" y="-40%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="li-pd-slit" x="-220%" y="-120%" width="540%" height="340%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
    </defs>
    <line x1="206" y1="180" x2="520" y2="180" stroke="var(--c-text-mute)" stroke-width="1.8" stroke-dasharray="7 7" opacity="0.55" />
    <g fill="url(#li-pd-bar)">
      <rect x="188" y="48" width="12" :height="S1.y - 48 - 5" rx="3" />
      <rect x="188" :y="S1.y + 5" width="12" :height="S2.y - S1.y - 10" rx="0" />
      <rect x="188" :y="S2.y + 5" width="12" :height="302 - S2.y" rx="3" />
    </g>
    <g fill="var(--c-accent-light)" opacity="0.55" filter="url(#li-pd-slit)">
      <circle :cx="slitX" :cy="S1.y" r="4.5" />
      <circle :cx="slitX" :cy="S2.y" r="4.5" />
    </g>
    <circle :cx="slitX" :cy="S1.y" r="2.6" fill="var(--c-accent-light)" />
    <circle :cx="slitX" :cy="S2.y" r="2.6" fill="var(--c-accent-light)" />
    <rect x="518" y="48" width="12" height="254" rx="4" fill="url(#li-pd-screen)" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <rect x="519.5" y="54" width="2" height="242" rx="1" fill="#ffffff" opacity="0.16" />
    <text x="168" :y="S1.y + 10" font-size="31" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">
      S<tspan dy="7" font-size="22">1</tspan>
    </text>
    <text x="168" :y="S2.y + 10" font-size="31" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">
      S<tspan dy="7" font-size="22">2</tspan>
    </text>
    <g v-for="p in points" :key="p.id">
      <g v-show="step >= p.reveal">
        <g :filter="'url(#li-pd-glow)'" opacity="0.3">
          <line
            :x1="slitX"
            :y1="S1.y"
            :x2="screenX"
            :y2="p.y"
            :stroke="p.bright ? 'var(--c-accent-light)' : 'var(--c-velocity)'"
            stroke-width="7"
          />
          <line
            :x1="slitX"
            :y1="S2.y"
            :x2="screenX"
            :y2="p.y"
            :stroke="p.bright ? 'var(--c-accent-light)' : 'var(--c-velocity)'"
            stroke-width="7"
          />
        </g>
        <line
          :x1="slitX"
          :y1="S1.y"
          :x2="screenX"
          :y2="p.y"
          :stroke="p.bright ? 'var(--c-accent-light)' : 'var(--c-velocity)'"
          stroke-width="3.1"
          opacity="0.86"
        />
        <line
          :x1="slitX"
          :y1="S2.y"
          :x2="screenX"
          :y2="p.y"
          :stroke="p.bright ? 'var(--c-accent-light)' : 'var(--c-velocity)'"
          stroke-width="3.1"
          opacity="0.68"
        />
        <circle
          :cx="screenX"
          :cy="p.y"
          r="14"
          :fill="p.bright ? 'var(--c-accent-light)' : 'var(--c-velocity)'"
          opacity="0.22"
        />
      </g>
      <circle :cx="screenX" :cy="p.y" r="6" :fill="step >= p.reveal ? (p.bright ? 'var(--c-accent-light)' : 'var(--c-velocity)') : 'var(--c-text-dim)'" />
      <text x="542" :y="p.y - 4" font-size="31" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">
        P<tspan dy="7" font-size="22">{{ p.sub }}</tspan>
      </text>
    </g>
    <text x="542" y="302" font-size="30" fill="var(--c-text-dim)">屏</text>
  </svg>
</template>

<script setup lang="ts">
interface Point {
  x: number;
  y: number;
}

interface ScreenPoint {
  id: string;
  sub: string;
  y: number;
  bright: boolean;
  reveal: number;
}

const { step = 0 } = defineProps<{ step?: number }>();

const cy = 180;
const slitX = 200;
const screenX = 520;
const L = screenX - slitX;
const d = 38;
const wavelength = 12;
const S1: Point = { x: slitX, y: cy - d / 2 };
const S2: Point = { x: slitX, y: cy + d / 2 };

// 坐标单位下的几何路程差（非真实尺度）：用于确定 P1、P2 三个位置，使 Δr 精确等于给定值
const pathDifference = (offset: number): number => {
  const r1 = Math.hypot(L, offset - d / 2);
  const r2 = Math.hypot(L, offset + d / 2);
  return r2 - r1;
};

const offsetFor = (target: number): number => {
  let lo = 0;
  let hi = L;
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if (pathDifference(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};

const points: ScreenPoint[] = [
  { id: "p0", sub: "0", y: cy - offsetFor(0), bright: true, reveal: 1 },
  { id: "p1", sub: "1", y: cy - offsetFor(wavelength / 2), bright: false, reveal: 2 },
  { id: "p2", sub: "2", y: cy - offsetFor(wavelength), bright: true, reveal: 3 },
];
</script>
