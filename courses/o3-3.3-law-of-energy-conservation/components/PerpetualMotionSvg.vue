<script setup lang="ts">
import { computed, useId } from "vue";

const { stage = 0 } = defineProps<{
  /** 分步：0 只画轮子；1 摩擦生热；2 机械能不断转化为内能 */
  stage?: number;
}>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const CX = 168;
const CY = 138;
const R = 86;

const spokes = computed(() =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return {
      x1: CX + 16 * Math.cos(a),
      y1: CY + 16 * Math.sin(a),
      x2: CX + R * Math.cos(a),
      y2: CY + R * Math.sin(a),
    };
  }),
);

const weights = computed(() =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const right = Math.cos(a) > -0.01;
    const r1 = right ? 58 : 26;
    const r2 = right ? 104 : 72;
    return {
      x1: CX + r1 * Math.cos(a),
      y1: CY + r1 * Math.sin(a),
      x2: CX + r2 * Math.cos(a),
      y2: CY + r2 * Math.sin(a),
      hx: CX + 58 * Math.cos(a),
      hy: CY + 58 * Math.sin(a),
      right,
    };
  }),
);
</script>

<template>
  <!-- 历史上一类永动机的设计：轮缘上铰接可摆动的配重 -->
  <svg viewBox="0 0 460 290" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-rim`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="0.5" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <linearGradient :id="`${uid}-weight`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#92400e" />
      </linearGradient>
      <radialGradient :id="`${uid}-hub`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient :id="`${uid}-heat`">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.26" />
        <stop offset="0.65" stop-color="#f59e0b" stop-opacity="0.12" />
        <stop offset="1" stop-color="#f59e0b" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="30" y1="246" x2="430" y2="246" stroke="var(--c-text-dim)" stroke-width="1.4" opacity="0.55" />
    <path :d="`M ${CX - 40} 246 L ${CX} ${CY + 24} L ${CX + 40} 246`" fill="none" stroke="var(--c-text-dim)" stroke-width="2" stroke-linejoin="round" />
    <circle :cx="CX" :cy="CY" :r="R" fill="none" :stroke="paint('rim')" stroke-width="4.4" />
    <circle :cx="CX" :cy="CY" :r="R - 6" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="3 6" />
    <line v-for="(s, i) in spokes" :key="`s${i}`" :x1="s.x1" :y1="s.y1" :x2="s.x2" :y2="s.y2" :stroke="paint('rim')" stroke-width="1.8" opacity="0.85" />
    <g v-for="(w, i) in weights" :key="`w${i}`">
      <line :x1="w.x1" :y1="w.y1" :x2="w.x2" :y2="w.y2" :stroke="paint('weight')" stroke-width="13" stroke-linecap="round" />
      <circle :cx="w.hx" :cy="w.hy" r="3.4" fill="var(--c-bg)" stroke="var(--c-accent)" stroke-width="1.4" />
    </g>
    <circle :cx="CX" :cy="CY" r="12" :fill="paint('hub')" stroke="var(--c-velocity)" stroke-width="2.4" />
    <circle :cx="CX" :cy="CY" r="4" fill="var(--c-text-dim)" />
    <text :x="CX" :y="CY - 108" font-size="15" fill="var(--c-text-dim)" text-anchor="middle">轮缘上的配重可以摆动</text>
    <CourseArrow :from="{ x: CX + R + 8, y: CY }" :to="{ x: CX + R + 76, y: CY }" stroke="var(--c-physics)" :stroke-width="2" />
    <text :x="CX + R + 12" :y="CY - 10" font-size="14" fill="var(--c-physics)">对外做功</text>

    <g v-if="stage >= 1">
      <circle cx="300" cy="94" r="66" :fill="paint('heat')" />
      <line x1="300" y1="78" x2="232" y2="94" stroke="var(--c-danger)" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.85" />
      <path d="M 244 88 l 6 -9 l 6 9 l 6 -9" fill="none" stroke="var(--c-danger)" stroke-width="1.6" />
      <text x="306" y="74" font-size="14" fill="var(--c-danger)">摩擦使机械能变成内能</text>
    </g>
    <g v-if="stage >= 2">
      <text x="250" y="272" font-size="14" fill="var(--c-accent)" text-anchor="middle">机械能不断转化为内能</text>
    </g>
  </svg>
</template>
