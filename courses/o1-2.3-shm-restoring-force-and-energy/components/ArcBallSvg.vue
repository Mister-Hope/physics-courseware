<!-- 第 11 页（2）：小球在光滑圆弧面上振动；showForces 时画 mg、F_N 与切向的 mg sinθ -->
<script setup lang="ts">
import { useId } from "vue";

const { showForces = false } = defineProps<{ showForces?: boolean }>();
const uid = useId();
const CX = 230;
const CY = 36;
const R = 170;
const BALL_R = 16;
const theta = (20 * Math.PI) / 180;
const sinT = Math.sin(theta);
const cosT = Math.cos(theta);
const arcLeft = { x: CX - R * sinT, y: CY + R * cosT };
const arcRight = { x: CX + R * sinT, y: CY + R * cosT };
const ball = { x: CX + (R - BALL_R) * sinT, y: CY + (R - BALL_R) * cosT };
const normalTo = { x: ball.x + 58 * sinT, y: ball.y + 58 * cosT };
const tangentTo = { x: ball.x - 50 * cosT, y: ball.y + 50 * sinT };
const mgTo = { x: ball.x, y: ball.y + 64 };
</script>

<template>
  <svg class="em-qual-svg" viewBox="0 0 460 280" role="img" aria-label="小球在光滑圆弧面上振动">
    <defs>
      <linearGradient :id="`ab23-${uid}-surface`" x1="0" x2="1">
        <stop offset="0" stop-color="#64748b" stop-opacity="0.45" />
        <stop offset="0.5" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#64748b" stop-opacity="0.45" />
      </linearGradient>
      <radialGradient :id="`ab23-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.32" stop-color="#f7c968" />
        <stop offset="0.75" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`ab23-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.34" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path
      :d="`M ${arcLeft.x.toFixed(1)} ${arcLeft.y.toFixed(1)} A ${R} ${R} 0 0 0 ${arcRight.x.toFixed(1)} ${arcRight.y.toFixed(1)}`"
      fill="none"
      stroke="var(--c-border-glow)"
      stroke-width="10"
      stroke-linecap="round"
      opacity="0.22"
    />
    <path
      :d="`M ${arcLeft.x.toFixed(1)} ${arcLeft.y.toFixed(1)} A ${R} ${R} 0 0 0 ${arcRight.x.toFixed(1)} ${arcRight.y.toFixed(1)}`"
      fill="none"
      :stroke="`url(#ab23-${uid}-surface)`"
      stroke-width="3.6"
      stroke-linecap="round"
    />
    <text x="230" y="254" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text-dim)">O</text>
    <circle :cx="ball.x" :cy="ball.y" :r="BALL_R + 14" :fill="`url(#ab23-${uid}-glow)`" />
    <circle :cx="ball.x" :cy="ball.y" :r="BALL_R" :fill="`url(#ab23-${uid}-ball)`" stroke="#fde68a" stroke-width="1.8" />
    <ellipse :cx="ball.x - 5" :cy="ball.y - 5" rx="6.4" ry="3.8" :transform="`rotate(-26 ${ball.x} ${ball.y})`" fill="#fff" opacity="0.5" />
    <g v-if="showForces">
      <circle :cx="CX" :cy="CY" r="4" fill="var(--c-text-dim)" />
      <line :x1="CX" :y1="CY" :x2="CX" :y2="CY + R" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.65" />
      <line :x1="CX" :y1="CY" :x2="ball.x" :y2="ball.y" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.65" />
      <path
        :d="`M ${CX} ${CY + 46} A 46 46 0 0 1 ${(CX + 46 * sinT).toFixed(1)} ${(CY + 46 * cosT).toFixed(1)}`"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2"
      />
      <text :x="CX + 24" :y="CY + 40" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">θ</text>
      <text :x="CX + 30" :y="CY + 78" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text-dim)">R</text>
      <CourseArrow :from="ball" :to="mgTo" stroke="var(--c-danger)" stroke-width="3" />
      <CourseArrow :from="ball" :to="normalTo" stroke="var(--c-sky)" stroke-width="3" />
      <CourseArrow :from="ball" :to="tangentTo" stroke="var(--c-accent)" stroke-width="3" />
      <text :x="mgTo.x + 10" :y="mgTo.y + 16" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-danger)">mg</text>
      <text :x="normalTo.x + 8" :y="normalTo.y + 8" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-sky)">
        F<tspan font-family="KaTeX_Main" font-size="16" font-style="normal" dy="6">N</tspan>
      </text>
      <text :x="tangentTo.x - 6" :y="tangentTo.y + 32" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent)">
        mg<tspan font-family="KaTeX_Main" font-style="normal" font-size="18">sin</tspan><tspan font-family="KaTeX_Math" font-style="italic">θ</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.em-qual-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
