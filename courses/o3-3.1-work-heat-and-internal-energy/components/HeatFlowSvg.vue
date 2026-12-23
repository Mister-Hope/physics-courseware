<script setup lang="ts">
// 3.1 P8：只靠传热时，热量从高温物体传向低温物体；高温物体放热、内能减少，低温物体吸热、内能增加。
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
const hotParticles = [
  { x: 70, y: 116, a: -30 },
  { x: 113, y: 136, a: 55 },
  { x: 152, y: 112, a: 160 },
  { x: 92, y: 164, a: 120 },
  { x: 143, y: 166, a: -55 },
];
const coldParticles = [
  { x: 308, y: 122, a: 20 },
  { x: 350, y: 142, a: -50 },
  { x: 390, y: 118, a: 150 },
  { x: 326, y: 166, a: 90 },
  { x: 380, y: 166, a: -15 },
];
const tip = (p: { x: number; y: number; a: number }, len: number): { x1: number; y1: number; x2: number; y2: number } => {
  const r = (p.a * Math.PI) / 180;
  return { x1: p.x - Math.cos(r) * len, y1: p.y - Math.sin(r) * len, x2: p.x + Math.cos(r) * len, y2: p.y + Math.sin(r) * len };
};
</script>

<template>
  <svg viewBox="0 0 460 286" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`${uid}-warm`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f87171" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#f87171" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient :id="`${uid}-cool`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient :id="`${uid}-hotbox`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.24" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient :id="`${uid}-coldbox`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.07" />
      </linearGradient>
      <radialGradient :id="`${uid}-hotmol`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.5" stop-color="#f87171" />
        <stop offset="1" stop-color="#dc2626" />
      </radialGradient>
      <radialGradient :id="`${uid}-coldmol`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
    </defs>

    <rect x="40" y="74" width="152" height="122" rx="16" :fill="paint('hotbox')" stroke="#f87171" stroke-width="2.2" />
    <rect x="268" y="74" width="152" height="122" rx="16" :fill="paint('coldbox')" stroke="var(--c-velocity)" stroke-width="2.2" />
    <rect v-if="step >= 1" x="180" y="128" width="100" height="14" rx="7" :fill="paint('warm')" />
    <rect v-if="step >= 1" x="190" y="128" width="86" height="14" rx="7" :fill="paint('cool')" />

    <text x="116" y="58" text-anchor="middle" font-size="18" fill="var(--c-text)">高温物体</text>
    <text x="344" y="58" text-anchor="middle" font-size="18" fill="var(--c-text)">低温物体</text>

    <g>
      <template v-for="(p, i) in hotParticles" :key="`h${i}`">
        <line
          :x1="tip(p, 10).x1"
          :y1="tip(p, 10).y1"
          :x2="tip(p, 18).x2"
          :y2="tip(p, 18).y2"
          stroke="#fca5a5"
          stroke-width="2.4"
          stroke-linecap="round"
          opacity="0.8"
        />
        <circle :cx="p.x" :cy="p.y" r="7.4" :fill="paint('hotmol')" />
      </template>
      <template v-for="(p, i) in coldParticles" :key="`c${i}`">
        <line
          :x1="tip(p, 6).x1"
          :y1="tip(p, 6).y1"
          :x2="tip(p, 10).x2"
          :y2="tip(p, 10).y2"
          stroke="#93c5fd"
          stroke-width="2.2"
          stroke-linecap="round"
          opacity="0.8"
        />
        <circle :cx="p.x" :cy="p.y" r="7.4" :fill="paint('coldmol')" />
      </template>
    </g>

    <g v-if="step >= 1">
      <line x1="196" y1="134" x2="240" y2="134" stroke="var(--c-accent)" stroke-width="5" stroke-linecap="round" />
      <polygon points="258,134 236,122 236,146" fill="var(--c-accent)" />
      <text x="230" y="112" text-anchor="middle" font-size="19" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">Q</text>
      <text x="344" y="230" text-anchor="middle" font-size="16" fill="var(--c-sky)">吸热：内能增加</text>
    </g>
    <g v-if="step >= 2">
      <text x="116" y="230" text-anchor="middle" font-size="16" fill="var(--c-danger)">放热：内能减少</text>
    </g>
    <text v-if="step === 0" x="230" y="272" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">热传递的方向：高温物体 → 低温物体</text>
    <text v-if="step >= 1" x="230" y="272" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">
      高温物体放出的热量 = 低温物体吸收的热量（不计其他损失）
    </text>
  </svg>
</template>
