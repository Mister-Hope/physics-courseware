<!-- 5.1 射线在磁场中的偏转：铅容器小孔射出细束，磁场垂直纸面向里，α 向上偏、β 向下偏、γ 不偏 -->
<template>
  <svg viewBox="0 0 860 270" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-source-aura`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.36" />
        <stop offset="0.5" stop-color="#e2a846" stop-opacity="0.14" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-source-core`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#92400e" />
      </radialGradient>
      <linearGradient :id="`${uid}-lead`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#1e293b" />
        <stop offset="1" stop-color="#0f172a" />
      </linearGradient>
      <linearGradient :id="`${uid}-film`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cbd5e1" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="#64748b" stop-opacity="0.4" />
        <stop offset="1" stop-color="#334155" stop-opacity="0.5" />
      </linearGradient>
      <marker :id="`${uid}-alpha-head`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-accent)" />
      </marker>
      <marker :id="`${uid}-beta-head`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-velocity)" />
      </marker>
      <pattern :id="`${uid}-field`" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="6.6" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" opacity="0.5" />
        <path d="M 13 13 L 27 27 M 27 13 L 13 27" stroke="var(--c-text-dim)" stroke-width="1.4" opacity="0.5" />
      </pattern>
    </defs>
    <rect x="170" y="28" width="420" height="214" :fill="paint('field')" stroke="var(--c-border)" stroke-width="1.2" stroke-dasharray="5 5" />
    <text x="176" y="20" font-size="16" fill="var(--c-text-dim)"><tspan font-family="KaTeX_Math" font-style="italic">B</tspan> 垂直纸面向里</text>
    <rect x="8" y="78" width="112" height="68" rx="6" :fill="paint('lead')" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <rect x="8" y="154" width="112" height="72" rx="6" :fill="paint('lead')" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <circle cx="52" cy="150" r="30" :fill="paint('source-aura')" />
    <circle cx="52" cy="150" r="9" :fill="paint('source-core')" />
    <line x1="52" y1="150" x2="170" y2="150" stroke="var(--c-accent)" stroke-width="2.2" stroke-linecap="round" />
    <text x="52" y="64" text-anchor="middle" font-size="16" fill="var(--c-accent)">放射源</text>
    <text x="58" y="246" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">铅容器</text>
    <g v-if="showSplit">
      <path d="M 170 150 C 220 150 340 74 590 74 L 790 74" fill="none" stroke="var(--c-accent)" stroke-width="9" stroke-linecap="round" opacity="0.14" />
      <path d="M 170 150 C 220 150 340 226 590 226 L 790 226" fill="none" stroke="var(--c-velocity)" stroke-width="9" stroke-linecap="round" opacity="0.14" />
      <path :d="gammaPath" fill="none" stroke="var(--c-text-dim)" stroke-width="7" stroke-linecap="round" opacity="0.12" />
      <path
        d="M 170 150 C 220 150 340 74 590 74 L 790 74"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="3"
        stroke-linecap="round"
        :marker-end="paint('alpha-head')"
      />
      <path
        d="M 170 150 C 220 150 340 226 590 226 L 790 226"
        fill="none"
        stroke="var(--c-velocity)"
        stroke-width="3"
        stroke-linecap="round"
        :marker-end="paint('beta-head')"
      />
      <path :d="gammaPath" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-linecap="round" />
    </g>
    <rect x="792" y="36" width="10" height="198" rx="2" :fill="paint('film')" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <text x="797" y="256" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">感光底片</text>
    <g v-if="showSplit">
      <circle cx="797" cy="74" r="3.4" fill="var(--c-accent)" />
      <circle cx="797" cy="150" r="3.4" fill="var(--c-text-dim)" />
      <circle cx="797" cy="226" r="3.4" fill="var(--c-velocity)" />
    </g>
    <g v-if="showLabels">
      <text x="600" y="56" font-size="19" fill="var(--c-accent)"><tspan font-family="KaTeX_Math" font-style="italic">α</tspan> 射线（氦核流）</text>
      <text x="600" y="182" font-size="19" fill="var(--c-text-dim)"><tspan font-family="KaTeX_Math" font-style="italic">γ</tspan> 射线（光子）</text>
      <text x="600" y="252" font-size="19" fill="var(--c-velocity)"><tspan font-family="KaTeX_Math" font-style="italic">β</tspan> 射线（电子流）</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed, useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const { step = 0 } = defineProps<{
  /** 当前点击步数：1 显示三束偏转，3 显示三条射线的名称 */
  step?: number;
}>();

const showSplit = computed((): boolean => step >= 1);
const showLabels = computed((): boolean => step >= 3);

/** γ 射线的波浪线：沿 y=150 从 x=170 画到 x=790 */
const gammaPath = computed((): string => {
  let d = "M 170 150";
  for (let x = 170; x < 790; x += 16) d += " q 4 -10 8 0 q 4 10 8 0";
  return d;
});
</script>
