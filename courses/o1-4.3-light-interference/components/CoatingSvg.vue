<!-- 4.3 第 10 页：增透膜与增反膜——薄膜前、后表面反射的两束光分别相互削弱或加强 -->
<template>
  <svg viewBox="0 0 900 342" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-coat-film" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.34" />
        <stop offset="0.35" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.3" />
      </linearGradient>
      <linearGradient id="li-coat-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-physics-light)" stop-opacity="0.28" />
        <stop offset="0.4" stop-color="var(--c-physics)" stop-opacity="0.14" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0.26" />
      </linearGradient>
      <linearGradient id="li-coat-sheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.12" />
        <stop offset="0.18" stop-color="#ffffff" stop-opacity="0.02" />
        <stop offset="0.78" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.08" />
      </linearGradient>
      <filter id="li-coat-glow" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="3.4" />
      </filter>
    </defs>
    <g v-for="panel in panels" :key="panel.key">
      <text :x="panel.cx" y="37" font-size="34" font-weight="700" fill="var(--c-text)" text-anchor="middle">{{ panel.title }}</text>
      <rect :x="panel.cx - 170" y="144" width="340" height="56" rx="5" fill="url(#li-coat-film)" />
      <rect :x="panel.cx - 170" y="200" width="340" height="58" rx="5" fill="url(#li-coat-base)" />
      <rect :x="panel.cx - 170" y="144" width="340" height="56" rx="5" fill="url(#li-coat-sheen)" />
      <rect :x="panel.cx - 170" y="200" width="340" height="58" rx="5" fill="url(#li-coat-sheen)" />
      <line
        :x1="panel.cx - 170"
        y1="144"
        :x2="panel.cx + 170"
        y2="144"
        stroke="var(--c-accent-light)"
        stroke-width="6"
        opacity="0.2"
        filter="url(#li-coat-glow)"
      />
      <line :x1="panel.cx - 170" y1="200" :x2="panel.cx + 170" y2="200" stroke="var(--c-accent)" stroke-width="5" opacity="0.24" filter="url(#li-coat-glow)" />
      <line :x1="panel.cx - 170" y1="144" :x2="panel.cx + 170" y2="144" stroke="var(--c-accent-light)" stroke-width="3" />
      <line :x1="panel.cx - 170" y1="200" :x2="panel.cx + 170" y2="200" stroke="var(--c-accent)" stroke-width="3" />
      <text :x="panel.cx - 153" y="183" font-size="28" fill="var(--c-text)">薄膜</text>
      <text :x="panel.cx - 153" y="239" font-size="28" fill="var(--c-text-dim)">基底</text>
      <g filter="url(#li-coat-glow)" opacity="0.3">
        <line
          v-for="(beam, bi) in beamsOf(panel.cx)"
          :key="bi"
          :x1="beam.x1"
          :y1="beam.y1"
          :x2="beam.x2"
          :y2="beam.y2"
          :stroke="beam.stroke"
          stroke-width="7"
        />
      </g>
      <CourseArrow
        v-for="(beam, bi) in beamsOf(panel.cx)"
        :key="bi"
        :from="{ x: beam.x1, y: beam.y1 }"
        :to="{ x: beam.x2, y: beam.y2 }"
        :stroke="beam.stroke"
        :stroke-width="beam.width"
      />
      <circle :cx="panel.cx - 18" cy="144" r="3.2" fill="var(--c-accent-light)" opacity="0.9" />
      <circle :cx="panel.cx - 6" cy="200" r="3.2" fill="var(--c-accent-light)" opacity="0.9" />
      <circle :cx="panel.cx + 6" cy="144" r="3.2" fill="var(--c-accent-light)" opacity="0.9" />
      <text :x="panel.cx" y="291" font-size="30" fill="var(--c-text)" text-anchor="middle">{{ panel.note1 }}</text>
      <text :x="panel.cx" y="328" font-size="30" font-weight="700" :fill="panel.color" text-anchor="middle">{{ panel.note2 }}</text>
    </g>
    <line x1="450" y1="58" x2="450" y2="320" stroke="var(--c-border)" stroke-width="1.8" stroke-dasharray="7 7" />
  </svg>
</template>

<script setup lang="ts">
interface Panel {
  key: string;
  cx: number;
  title: string;
  note1: string;
  note2: string;
  color: string;
}

interface Beam {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
  width: number;
}

const beamsOf = (cx: number): Beam[] => [
  { x1: cx - 58, y1: 54, x2: cx - 18, y2: 144, stroke: "var(--c-text-dim)", width: 3.2 },
  { x1: cx - 18, y1: 144, x2: cx + 22, y2: 54, stroke: "var(--c-accent-light)", width: 3.2 },
  { x1: cx - 18, y1: 144, x2: cx - 6, y2: 200, stroke: "var(--c-accent)", width: 2.8 },
  { x1: cx - 6, y1: 200, x2: cx + 6, y2: 144, stroke: "var(--c-accent)", width: 2.8 },
  { x1: cx + 6, y1: 144, x2: cx + 46, y2: 54, stroke: "var(--c-accent-light)", width: 3.2 },
];

const panels: Panel[] = [
  {
    key: "ar",
    cx: 230,
    title: "增透膜",
    note1: "两束反射光相互削弱",
    note2: "→ 透射光增强",
    color: "var(--c-physics-light)",
  },
  {
    key: "hr",
    cx: 670,
    title: "增反膜",
    note1: "两束反射光相互加强",
    note2: "→ 反射光增强",
    color: "var(--c-accent-light)",
  },
];
</script>
