<!-- 第 7 页：把入射振幅 E0 沿检偏器 Q 的透振方向分解；只有平行分量 E0 cosθ 通过，光强与振幅平方成正比 -->
<template>
  <svg viewBox="0 0 440 288" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="pz-malus-origin" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fff3c4" stop-opacity="0.55" />
        <stop offset="0.3" stop-color="#e2a846" stop-opacity="0.24" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-malus-axis" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.16" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle :cx="cx" :cy="cy" r="42" fill="url(#pz-malus-origin)" />
    <g v-if="step >= 1">
      <circle :cx="axisForward.x" :cy="axisForward.y" r="32" fill="url(#pz-malus-axis)" />
      <CourseArrow :from="{ x: cx, y: cy }" :to="axisForward" stroke="var(--c-physics)" :stroke-width="3" />
      <CourseArrow :from="{ x: cx, y: cy }" :to="axisBackward" stroke="var(--c-physics)" :stroke-width="3" opacity="0.7" />
      <path :d="angleArc" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
      <text :x="thetaLabel.x" :y="thetaLabel.y" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-accent)">θ</text>
      <text x="376" y="128" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" font-weight="700" fill="var(--c-physics)">Q</text>
    </g>
    <g v-if="step >= 2">
      <line :x1="parEnd.x" :y1="parEnd.y" :x2="tip.x" :y2="tip.y" stroke="var(--c-neutral-300)" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.62" />
      <line :x1="perpEnd.x" :y1="perpEnd.y" :x2="tip.x" :y2="tip.y" stroke="var(--c-neutral-300)" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.62" />
      <CourseArrow :from="{ x: cx, y: cy }" :to="perpEnd" stroke="var(--c-danger)" :stroke-width="3.4" opacity="0.86" />
      <CourseArrow :from="{ x: cx, y: cy }" :to="parEnd" stroke="var(--c-physics)" :stroke-width="4.6" />
      <text :x="parallelLabel.x" :y="parallelLabel.y" text-anchor="start" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-physics)">
        E<tspan baseline-shift="sub" font-size="15">∥</tspan>
      </text>
      <text :x="perpLabel.x" :y="perpLabel.y" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-danger)">
        E<tspan baseline-shift="sub" font-size="15">⊥</tspan>
      </text>
    </g>
    <CourseArrow :from="{ x: cx, y: cy }" :to="tip" stroke="var(--c-accent)" :stroke-width="4.8" />
    <CourseArrow :from="{ x: cx, y: cy }" :to="tip" stroke="#fbbf24" :stroke-width="12" opacity="0.12" />
    <circle :cx="cx" :cy="cy" r="5.5" fill="#fbbf24" stroke="#fff3c4" stroke-width="1" />
    <text x="164" y="116" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent)">
      E<tspan baseline-shift="sub" font-size="16">0</tspan>
    </text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Point {
  x: number;
  y: number;
}

const { step: rawStep = 0 } = defineProps<{ step?: number }>();

const cx = 180;
const cy = 230;
const amplitude = 142;
const theta = (60 * Math.PI) / 180;
const unit = { x: Math.sin(theta), y: -Math.cos(theta) };
const perpendicular = { x: -Math.cos(theta), y: -Math.sin(theta) };
const pointAt = (vector: Point, length: number): Point => ({
  x: cx + vector.x * length,
  y: cy + vector.y * length,
});

const tip = { x: cx, y: cy - amplitude };
const parEnd = pointAt(unit, amplitude * Math.cos(theta));
const perpEnd = pointAt(perpendicular, amplitude * Math.sin(theta));
const axisForward = pointAt(unit, 186);
const axisBackward = pointAt(unit, -44);

const angleArc = computed(() => {
  const start = { x: cx, y: cy - 48 };
  const end = pointAt(unit, 48);
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A 48 48 0 0 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
});
const thetaLabel = pointAt({ x: Math.cos(-Math.PI / 3), y: Math.sin(-Math.PI / 3) }, 64);
const parallelLabel = { x: parEnd.x + 12, y: parEnd.y - 4 };
const perpLabel = { x: perpEnd.x - 13, y: perpEnd.y - 10 };

const step = computed(() => rawStep);
</script>
