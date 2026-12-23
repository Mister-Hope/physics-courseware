<!-- 4.1 P12：微观能量量子化（台阶）与宏观弹簧振子能量连续（可任意取值）的对比 -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 440 250" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-level`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#b45309" />
        <stop offset="0.5" stop-color="#fde68a" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <linearGradient :id="`${uid}-bar`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.65" />
        <stop offset="0.5" stop-color="#3b82f6" stop-opacity="0.32" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.12" />
      </linearGradient>
      <radialGradient :id="`${uid}-blue`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.34" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="220" y1="44" x2="220" y2="216" stroke="var(--c-border)" stroke-width="1.2" stroke-dasharray="5 5" />
    <text x="112" y="30" text-anchor="middle" font-size="13" fill="var(--c-accent)">微观：分立</text>
    <g stroke="var(--c-accent)" stroke-width="8" stroke-linecap="round" opacity="0.16">
      <line x1="54" y1="196" x2="176" y2="196" />
      <line x1="54" y1="156" x2="176" y2="156" />
      <line x1="54" y1="116" x2="176" y2="116" />
      <line x1="54" y1="76" x2="176" y2="76" />
    </g>
    <line x1="54" y1="196" x2="176" y2="196" :stroke="paint('level')" stroke-width="2.8" />
    <line x1="54" y1="156" x2="176" y2="156" :stroke="paint('level')" stroke-width="2.8" />
    <line x1="54" y1="116" x2="176" y2="116" :stroke="paint('level')" stroke-width="2.8" />
    <line x1="54" y1="76" x2="176" y2="76" :stroke="paint('level')" stroke-width="2.8" />
    <text x="48" y="200" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-text-dim)">E0</text>
    <text x="48" y="160" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-text-dim)">ε</text>
    <text x="48" y="120" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-text-dim)">2ε</text>
    <text x="48" y="80" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-text-dim)">3ε</text>
    <CourseArrow :from="{ x: 150, y: 190 }" :to="{ x: 150, y: 162 }" stroke="var(--c-text-dim)" :stroke-width="1.2" :head-size="6" />
    <text x="160" y="180" font-family="KaTeX_Math" font-style="italic" font-size="12" fill="var(--c-text-dim)">ε</text>
    <text x="112" y="232" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">只能取 ε 的整数倍</text>
    <text x="330" y="30" text-anchor="middle" font-size="13" fill="var(--c-velocity)">宏观：连续</text>
    <rect x="324" y="76" width="12" height="120" rx="6" :fill="paint('bar')" />
    <circle cx="330" cy="132" r="13" :fill="paint('halo')" />
    <circle cx="330" cy="132" r="7" :fill="paint('blue')" />
    <CourseArrow :from="{ x: 366, y: 196 }" :to="{ x: 366, y: 76 }" stroke="var(--c-velocity)" :stroke-width="1.2" :head-size="6" />
    <CourseArrow :from="{ x: 366, y: 76 }" :to="{ x: 366, y: 196 }" stroke="var(--c-velocity)" :stroke-width="1.2" :head-size="6" />
    <text x="330" y="232" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">能量可取任意值</text>
  </svg>
</template>
