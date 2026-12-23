<!-- 第 9 页：普通光源的波列频率、相位各异；点击后显示频率相同、相位差恒定、振动方向一致的激光波列 -->
<template>
  <svg viewBox="0 0 880 276" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="pz-laser-glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.05" />
        <stop offset="18%" stop-color="#e2a846" stop-opacity="0.42" />
        <stop offset="82%" stop-color="#e2a846" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.05" />
      </linearGradient>
      <linearGradient id="pz-source-laser" x1="100" y1="0" x2="796" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.58" />
        <stop offset="0.14" stop-color="var(--c-accent-light)" />
        <stop offset="0.86" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.58" />
      </linearGradient>
      <filter id="pz-source-bloom" x="-8%" y="-60%" width="116%" height="220%">
        <feGaussianBlur stdDeviation="3.4" />
      </filter>
    </defs>
    <text x="28" y="34" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="var(--c-neutral-200)">普通光源</text>
    <text x="148" y="34" font-family="system-ui, sans-serif" font-size="19" fill="var(--c-text-dim)">不同原子独立、随机发光</text>
    <g filter="url(#pz-source-bloom)" opacity="0.5">
      <path :d="ordinaryWaves[0]" fill="none" stroke="var(--c-accent)" stroke-width="9" stroke-linecap="round" opacity="0.5" />
      <path :d="ordinaryWaves[1]" fill="none" stroke="var(--c-velocity)" stroke-width="9" stroke-linecap="round" opacity="0.5" />
      <path :d="ordinaryWaves[2]" fill="none" stroke="var(--c-danger)" stroke-width="9" stroke-linecap="round" opacity="0.5" />
      <path :d="ordinaryWaves[3]" fill="none" stroke="var(--c-physics)" stroke-width="9" stroke-linecap="round" opacity="0.5" />
    </g>
    <path :d="ordinaryWaves[0]" fill="none" stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round" opacity="0.92" />
    <path :d="ordinaryWaves[1]" fill="none" stroke="var(--c-velocity)" stroke-width="3.4" stroke-linecap="round" opacity="0.9" />
    <path :d="ordinaryWaves[2]" fill="none" stroke="var(--c-danger)" stroke-width="3.4" stroke-linecap="round" opacity="0.86" />
    <path :d="ordinaryWaves[3]" fill="none" stroke="var(--c-physics)" stroke-width="3.4" stroke-linecap="round" opacity="0.88" />
    <line x1="92" y1="150" x2="788" y2="150" stroke="var(--c-neutral-600)" stroke-width="1.5" stroke-dasharray="4 9" opacity="0.7" />
    <g :style="{ visibility: reveal ? 'visible' : 'hidden' }">
      <text x="28" y="181" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="var(--c-accent)">激光</text>
      <text x="103" y="181" font-family="system-ui, sans-serif" font-size="19" fill="var(--c-text-dim)">频率相同、相位差恒定、振动方向一致</text>
      <rect x="82" y="188" width="718" height="52" rx="26" fill="url(#pz-laser-glow)" />
      <path :d="laserWave" fill="none" stroke="var(--c-accent)" stroke-width="10" stroke-linecap="round" opacity="0.18" filter="url(#pz-source-bloom)" />
      <path :d="laserWave" fill="none" stroke="url(#pz-source-laser)" stroke-width="3.8" stroke-linecap="round" />
      <path
        class="pz-source-flow"
        :d="laserWave"
        fill="none"
        stroke="#fef3c7"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-dasharray="2 28"
        opacity="0.78"
      />
      <CourseArrow :from="{ x: 808, y: 214 }" :to="{ x: 862, y: 214 }" stroke="var(--c-accent)" :stroke-width="3" />
    </g>
    <g :style="{ visibility: reveal ? 'hidden' : 'visible' }">
      <text x="440" y="222" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" fill="var(--c-neutral-500)">激光：？</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ reveal?: boolean }>();

interface WaveOptions {
  x0: number;
  x1: number;
  y: number;
  amplitude: number;
  cycles: number;
  phase: number;
}

const makeWave = ({ x0, x1, y, amplitude, cycles, phase }: WaveOptions): string => {
  const points: string[] = [];
  for (let index = 0; index <= 100; index++) {
    const t = index / 100;
    const x = x0 + (x1 - x0) * t;
    const yy = y - amplitude * Math.sin(t * Math.PI * 2 * cycles + phase);
    points.push(`${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${yy.toFixed(1)}`);
  }
  return points.join(" ");
};

const ordinaryWaves = [
  makeWave({ x0: 54, x1: 252, y: 94, amplitude: 15, cycles: 3.1, phase: 0.2 }),
  makeWave({ x0: 206, x1: 430, y: 119, amplitude: 13, cycles: 4.7, phase: 1.8 }),
  makeWave({ x0: 420, x1: 620, y: 87, amplitude: 15, cycles: 3.2, phase: 2.7 }),
  makeWave({ x0: 578, x1: 846, y: 117, amplitude: 13, cycles: 5.3, phase: 0.9 }),
];
const laserWave = makeWave({ x0: 100, x1: 796, y: 214, amplitude: 19, cycles: 7, phase: 0 });
</script>

<style scoped>
.pz-source-flow {
  animation: pz-source-flow 1.7s linear infinite;
}

@keyframes pz-source-flow {
  to {
    stroke-dashoffset: -30;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pz-source-flow {
    animation: none;
  }
}
</style>
