<!-- 4.3 第 8 页：红、黄、蓝三色光在相同双缝装置中的条纹间距（按 Δx=lλ/d 的真实比例计算） -->
<template>
  <svg viewBox="0 0 920 264" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-fringe-stage" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8fafc" stop-opacity="0.09" />
        <stop offset="0.36" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.06" />
      </linearGradient>
    </defs>
    <g v-for="row in rows" :key="row.name">
      <text x="22" :y="row.y + 10" font-size="29" font-weight="700" :fill="row.color">{{ row.name }}</text>
      <rect x="112" :y="row.y - 29" width="760" height="58" rx="14" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="1.5" />
      <rect x="112" :y="row.y - 29" width="760" height="58" rx="14" fill="url(#li-fringe-stage)" />
      <line x1="124" :y1="row.y - 24" x2="860" :y2="row.y - 24" :stroke="row.color" stroke-opacity="0.23" stroke-width="1.2" />
      <rect
        v-for="bar in row.bars"
        :key="`halo-${bar.k}`"
        :x="bar.x - 9"
        :y="row.y - 24"
        width="18"
        height="48"
        rx="8"
        :fill="row.color"
        :opacity="bar.opacity * 0.16"
      />
      <rect v-for="bar in row.bars" :key="bar.k" :x="bar.x - 3.5" :y="row.y - 23" width="7" height="46" rx="3.5" :fill="row.color" :opacity="bar.opacity" />
    </g>
  </svg>
</template>

<script setup lang="ts">
interface Bar {
  k: number;
  x: number;
  opacity: number;
}

interface Row {
  name: string;
  color: string;
  y: number;
  bars: Bar[];
}

interface LightSpec {
  name: string;
  wavelengthNm: number;
  color: string;
  y: number;
}

const L = 1;
const d = 0.2;
const pxPerMm = 16;
const cx = 492;
const specs: LightSpec[] = [
  { name: "红光", wavelengthNm: 650, color: "#f87171", y: 56 },
  { name: "黄光", wavelengthNm: 580, color: "#fbbf24", y: 139 },
  { name: "蓝光", wavelengthNm: 450, color: "#60a5fa", y: 222 },
];

const rows: Row[] = specs.map((spec) => {
  const spacingMm = ((L * spec.wavelengthNm * 1e-9) / (d * 1e-3)) * 1000;
  const spacingPx = spacingMm * pxPerMm;
  const bars: Bar[] = [];
  for (let k = -22; k <= 22; k += 1) {
    const x = cx + k * spacingPx;
    if (x < 130 || x > 854) continue;
    bars.push({ k, x, opacity: 0.98 - 0.028 * Math.abs(k) });
  }
  return { name: spec.name, color: spec.color, y: spec.y, bars };
});
</script>
