<!-- 4.2 第 7 页：潜水员看到的范围；按 sin C = 1/n 由入射角 C 算出倒立圆锥顶角 2C -->
<template>
  <svg viewBox="0 0 760 470" width="760" height="470" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="diver-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c4a6e" stop-opacity="0.55" />
        <stop offset="1" stop-color="#082f49" stop-opacity="0.25" />
      </linearGradient>
      <linearGradient id="diver-cone" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.22" />
        <stop offset="1" stop-color="#38bdf8" stop-opacity="0.10" />
      </linearGradient>
      <linearGradient id="diver-depth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7dd3fc" stop-opacity="0.13" />
        <stop offset="0.16" stop-color="#0ea5e9" stop-opacity="0.01" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.26" />
      </linearGradient>
    </defs>
    <rect x="0" y="150" width="760" height="320" fill="url(#diver-water)" />
    <rect x="0" y="150" width="760" height="320" fill="url(#diver-depth)" />
    <path d="M 18 158 q 24 -8 48 0 t 48 0 M 584 158 q 24 -8 48 0 t 48 0" fill="none" stroke="#7dd3fc" stroke-width="2" opacity="0.3" />
    <ellipse cx="380" cy="452" rx="270" ry="9" fill="#020617" opacity="0.26" />
    <text x="30" y="112" fill="var(--c-text-dim)" font-size="36">空气</text>
    <text x="30" y="204" fill="#93c5fd" font-size="36">水</text>
    <circle cx="614" cy="226" r="4" fill="none" stroke="#7dd3fc" stroke-width="1.4" opacity="0.24" />
    <circle cx="628" cy="202" r="2.4" fill="none" stroke="#bae6fd" stroke-width="1.2" opacity="0.26" />
    <polygon v-if="showAngle" :points="`${eL.x},${eL.y} ${diver.x},${diver.y} ${eR.x},${eR.y}`" fill="url(#diver-cone)" />
    <line x1="0" y1="150" x2="760" y2="150" stroke="#93c5fd" stroke-width="3" />
    <line x1="1" y1="153.5" x2="759" y2="153.5" stroke="#e0f2fe" stroke-width="1.2" opacity="0.36" />
    <line :x1="eL.x" y1="76" :x2="eL.x" y2="230" stroke="var(--c-text-dim)" stroke-width="2" stroke-dasharray="7 7" />
    <line :x1="eR.x" y1="76" :x2="eR.x" y2="230" stroke="var(--c-text-dim)" stroke-width="2" stroke-dasharray="7 7" />
    <g stroke-linecap="round" opacity="0.13">
      <line :x1="sourceL.x" :y1="sourceL.y" :x2="eL.x" :y2="eL.y" stroke="#e2a846" stroke-width="13" />
      <line :x1="sourceR.x" :y1="sourceR.y" :x2="eR.x" :y2="eR.y" stroke="#e2a846" stroke-width="13" />
      <line :x1="eL.x" :y1="eL.y" :x2="diver.x" :y2="diver.y" stroke="#60a5fa" stroke-width="13" />
      <line :x1="eR.x" :y1="eR.y" :x2="diver.x" :y2="diver.y" stroke="#60a5fa" stroke-width="13" />
    </g>
    <CourseArrow :from="sourceL" :to="eL" stroke="var(--c-accent)" :stroke-width="4" :head-size="12" />
    <CourseArrow :from="sourceR" :to="eR" stroke="var(--c-accent)" :stroke-width="4" :head-size="12" />
    <CourseArrow :from="eL" :to="diver" stroke="var(--c-physics)" :stroke-width="4" :head-size="12" />
    <CourseArrow :from="eR" :to="diver" stroke="var(--c-physics)" :stroke-width="4" :head-size="12" />
    <circle :cx="diver.x" :cy="diver.y" r="18" fill="#38bdf8" opacity="0.11" />
    <circle :cx="diver.x" :cy="diver.y" r="8" fill="#0f172a" stroke="#bae6fd" stroke-width="3" />
    <text :x="diver.x + 22" :y="diver.y + 40" fill="var(--c-text-dim)" font-size="36">潜水员</text>
    <g v-if="showAngle">
      <path :d="arcC" fill="none" stroke="var(--c-accent)" stroke-width="2.6" />
      <text :x="labelC.x" :y="labelC.y" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="36" text-anchor="middle">C</text>
      <path :d="arcApex" fill="none" stroke="var(--c-accent)" stroke-width="2.6" />
      <text :x="diver.x" :y="diver.y - 112" fill="var(--c-accent)" font-family="KaTeX_Main" font-size="36" text-anchor="middle">
        2<tspan font-family="KaTeX_Math" font-style="italic">C</tspan> ≈ {{ apexDeg }}°
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ showAngle?: boolean }>();

interface Point {
  x: number;
  y: number;
}

const n = 1.33;
const diver = { x: 380, y: 372 };
const surfaceY = 150;
const criticalRad = Math.asin(1 / n);
const criticalDeg = (criticalRad * 180) / Math.PI;
const criticalRounded = Number(criticalDeg.toFixed(1));
const apexDeg = (2 * criticalRounded).toFixed(1);
const depth = diver.y - surfaceY;
const halfBase = depth * Math.tan(criticalRad);
const eL = { x: diver.x - halfBase, y: surfaceY };
const eR = { x: diver.x + halfBase, y: surfaceY };
const shallow = (6 * Math.PI) / 180;
const rayStart = 110;
const sourceL = { x: eL.x - rayStart * Math.cos(shallow), y: eL.y - rayStart * Math.sin(shallow) };
const sourceR = { x: eR.x + rayStart * Math.cos(shallow), y: eR.y - rayStart * Math.sin(shallow) };
const pointAt = (origin: Point, radius: number, angle: number): Point => ({
  x: origin.x + radius * Math.cos(angle),
  y: origin.y + radius * Math.sin(angle),
});
const arcC = ((): string => {
  const rayAngle = Math.atan2(diver.y - eL.y, diver.x - eL.x);
  const p1 = pointAt(eL, 52, rayAngle);
  const p2 = pointAt(eL, 52, Math.PI / 2);
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A 52 52 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
})();
const labelC = pointAt(eL, 74, (Math.atan2(diver.y - eL.y, diver.x - eL.x) + Math.PI / 2) / 2);
const arcApex = ((): string => {
  const angleL = Math.atan2(eL.y - diver.y, eL.x - diver.x);
  const angleR = Math.atan2(eR.y - diver.y, eR.x - diver.x);
  const p1 = pointAt(diver, 82, angleL);
  const p2 = pointAt(diver, 82, angleR);
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A 82 82 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
})();
</script>
