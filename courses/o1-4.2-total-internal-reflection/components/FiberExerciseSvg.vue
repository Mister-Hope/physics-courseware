<!-- 4.2 第 8 页：光导纤维端面入射与芯壁全反射；由 Snell 定律 sin i = n sin r 计算折射角，再按几何求芯壁入射角与光路 -->
<template>
  <svg viewBox="0 0 760 350" width="760" height="350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="exercise-glass-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#075985" />
        <stop offset="0.5" stop-color="#0c4a6e" />
        <stop offset="1" stop-color="#075985" />
      </linearGradient>
      <linearGradient id="exercise-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bae6fd" stop-opacity="0.24" />
        <stop offset="0.18" stop-color="#7dd3fc" stop-opacity="0.04" />
        <stop offset="0.8" stop-color="#1e40af" stop-opacity="0.02" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.24" />
      </linearGradient>
    </defs>
    <rect x="100" y="125" width="640" height="100" rx="4" fill="url(#exercise-glass-grad)" stroke="#7dd3fc" stroke-width="2.4" />
    <rect x="100" y="125" width="640" height="100" rx="4" fill="url(#exercise-sheen)" />
    <line x1="106" y1="129" x2="734" y2="129" stroke="#e0f2fe" stroke-width="1.2" opacity="0.3" />
    <line x1="100" y1="125" x2="100" y2="225" stroke="#bae6fd" stroke-width="3.4" />
    <line x1="740" y1="125" x2="740" y2="225" stroke="#94a3b8" stroke-width="2.2" opacity="0.75" />
    <text x="62" y="116" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="40" text-anchor="middle">A</text>
    <text x="62" y="258" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="40" text-anchor="middle">B</text>
    <text x="330" y="106" fill="#e0f2fe" font-size="40">玻璃丝</text>
    <text x="8" y="58" fill="var(--c-accent)" font-size="40">入射光</text>
    <g v-if="showRay">
      <g stroke-linecap="round" opacity="0.14">
        <line :x1="source.x" :y1="source.y" :x2="entry.x" :y2="entry.y" stroke="#e2a846" stroke-width="13" />
        <line
          v-for="(seg, index) in trace.segments"
          :key="`glow-${index}`"
          :x1="seg.from.x"
          :y1="seg.from.y"
          :x2="seg.to.x"
          :y2="seg.to.y"
          stroke="#60a5fa"
          stroke-width="13"
        />
      </g>
      <CourseArrow :from="source" :to="entry" stroke="var(--c-accent)" :stroke-width="4.2" :head-size="12" />
      <CourseArrow v-for="(seg, index) in trace.segments" :key="index" :from="seg.from" :to="seg.to" stroke="#7dd3fc" :stroke-width="4.2" :head-size="12" />
    </g>
    <g v-if="showAngles">
      <line x1="20" :y1="entry.y" x2="176" :y2="entry.y" stroke="var(--c-text-dim)" stroke-width="2.6" stroke-dasharray="7 7" opacity="0.9" />
      <path :d="entryArcBig" fill="none" stroke="var(--c-accent)" stroke-width="3" />
      <text :x="entryLabel.x" :y="entryLabel.y + 8" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="40" text-anchor="middle">
        θ<tspan font-size="26" dy="6">1</tspan>
      </text>
      <path :d="entryArcSmall" fill="none" stroke="var(--c-accent)" stroke-width="3" />
      <text
        :x="refractionLabel.x"
        :y="refractionLabel.y + 11"
        fill="var(--c-accent)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="40"
        text-anchor="middle"
      >
        r
      </text>
      <line
        :x1="trace.firstHit.x"
        y1="108"
        :x2="trace.firstHit.x"
        y2="292"
        stroke="var(--c-text-dim)"
        stroke-width="2.6"
        stroke-dasharray="7 7"
        opacity="0.9"
      />
      <path :d="wallArc" fill="none" stroke="var(--c-accent)" stroke-width="3" />
      <text :x="wallLabel.x" :y="wallLabel.y + 9" fill="var(--c-accent)" font-family="KaTeX_Main" font-size="40" text-anchor="start">
        90°-<tspan font-family="KaTeX_Math" font-style="italic">r</tspan>
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Point {
  x: number;
  y: number;
}
const {
  n = Math.SQRT2,
  incidenceDeg = 40,
  showRay = false,
  showAngles = false,
} = defineProps<{
  n?: number;
  incidenceDeg?: number;
  showRay?: boolean;
  showAngles?: boolean;
}>();

const entry: Point = { x: 100, y: 174 };
const coreTop = 125;
const coreBottom = 225;
const rightEnd = 740;
const incidenceRad = computed(() => (incidenceDeg * Math.PI) / 180);
const refractionRad = computed(() => Math.asin(Math.sin(incidenceRad.value) / n));
const source = computed<Point>(() => ({
  x: entry.x - 95 * Math.cos(incidenceRad.value),
  y: entry.y - 95 * Math.sin(incidenceRad.value),
}));
const trace = computed(() => {
  const points: Point[] = [{ ...entry }];
  const angle = refractionRad.value;
  const dx = Math.cos(angle);
  let dy = Math.sin(angle);
  let p: Point = { ...entry };
  for (let bounce = 0; bounce < 16; bounce++) {
    const boundaryY = dy > 0 ? coreBottom : coreTop;
    const tWall = (boundaryY - p.y) / dy;
    const tEnd = (rightEnd - p.x) / dx;
    if (tEnd <= tWall + 1e-9) {
      const exit = { x: rightEnd, y: p.y + tEnd * dy };
      points.push(exit);
      break;
    }
    const hit = { x: p.x + tWall * dx, y: boundaryY };
    points.push(hit);
    p = hit;
    dy = -dy;
  }
  return {
    points,
    firstHit: points[1],
    segments: points.slice(0, -1).map((from, index) => ({ from, to: points[index + 1] })),
  };
});
const polar = (origin: Point, radius: number, angle: number): Point => ({
  x: origin.x + radius * Math.cos(angle),
  y: origin.y + radius * Math.sin(angle),
});
const entryArcBig = computed(() => {
  const a = polar(entry, 46, Math.PI);
  const b = polar(entry, 46, Math.PI + incidenceRad.value);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 46 46 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
});
const entryLabel = computed(() => polar(entry, 72, (195 * Math.PI) / 180));
const entryArcSmall = computed(() => {
  const a = polar(entry, 52, 0);
  const b = polar(entry, 52, refractionRad.value);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 52 52 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
});
const refractionLabel = computed(() => polar(entry, 86, refractionRad.value / 2));
const wallArc = computed(() => {
  const hit = trace.value.firstHit;
  const a = polar(hit, 40, refractionRad.value);
  const b = polar(hit, 40, Math.PI / 2);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A 40 40 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
});
const wallLabel = computed(() => polar(trace.value.firstHit, 70, (refractionRad.value + Math.PI / 2) / 2));
</script>
