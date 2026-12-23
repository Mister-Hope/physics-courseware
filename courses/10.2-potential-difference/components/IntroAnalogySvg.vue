<script setup lang="ts">
/** 第 2 页引课：左边是从 6 楼走到 8 楼（做功只看高度差），右边是电场中的 A、B 两点（静电力做功看什么？）。 */
</script>

<template>
  <svg viewBox="0 0 620 240" width="620" height="240">
    <defs>
      <linearGradient id="ia-stair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-600)" stop-opacity="0.42" />
        <stop offset="1" stop-color="var(--c-neutral-900)" stop-opacity="0.15" />
      </linearGradient>
      <linearGradient id="ia-stair-hi" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-300)" stop-opacity="0.9" />
        <stop offset="1" stop-color="var(--c-neutral-500)" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="ia-wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.02" />
      </linearGradient>
      <radialGradient id="ia-node" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.4" stop-color="var(--c-accent)" stop-opacity="0.35" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path d="M 40 205 H 120 V 165 H 180 V 125 H 240 V 85 H 300 V 220 H 40 Z" fill="url(#ia-stair)" />
    <path d="M 40 205 H 120 V 165 H 180 V 125 H 240 V 85 H 300" fill="none" stroke="url(#ia-stair-hi)" stroke-width="3" stroke-linejoin="round" />
    <line x1="120" y1="165" x2="120" y2="220" stroke="var(--c-neutral-700)" stroke-width="1.2" opacity="0.5" />
    <line x1="180" y1="125" x2="180" y2="220" stroke="var(--c-neutral-700)" stroke-width="1.2" opacity="0.5" />
    <line x1="240" y1="85" x2="240" y2="220" stroke="var(--c-neutral-700)" stroke-width="1.2" opacity="0.5" />
    <text x="36" y="228" fill="var(--c-text-dim)" font-size="13">6 楼</text>
    <text x="292" y="72" fill="var(--c-text-dim)" font-size="13" text-anchor="middle">8 楼</text>
    <line x1="300" y1="205" x2="356" y2="205" stroke="var(--c-neutral-500)" stroke-width="1.2" stroke-dasharray="4 4" />
    <line x1="300" y1="85" x2="356" y2="85" stroke="var(--c-neutral-500)" stroke-width="1.2" stroke-dasharray="4 4" />
    <CourseArrow :from="{ x: 360, y: 205 }" :to="{ x: 360, y: 85 }" stroke="var(--c-accent)" stroke-width="2.4" />
    <text x="372" y="150" fill="var(--c-accent)" font-size="13">高度差</text>
    <line x1="440" y1="28" x2="440" y2="222" stroke="var(--c-border)" stroke-width="1.2" stroke-dasharray="5 5" />
    <rect x="454" y="54" width="160" height="152" rx="12" fill="url(#ia-wash)" />
    <line x1="470" y1="80" x2="600" y2="80" stroke="var(--c-field)" stroke-width="1.8" opacity="0.55" />
    <line x1="470" y1="130" x2="600" y2="130" stroke="var(--c-field)" stroke-width="1.8" opacity="0.55" />
    <line x1="470" y1="180" x2="600" y2="180" stroke="var(--c-field)" stroke-width="1.8" opacity="0.55" />
    <CourseArrow :from="{ x: 470, y: 80 }" :to="{ x: 605, y: 80 }" stroke="var(--c-field)" stroke-width="1.8" />
    <CourseArrow :from="{ x: 470, y: 130 }" :to="{ x: 605, y: 130 }" stroke="var(--c-field)" stroke-width="1.8" />
    <CourseArrow :from="{ x: 470, y: 180 }" :to="{ x: 605, y: 180 }" stroke="var(--c-field)" stroke-width="1.8" />
    <circle cx="505" cy="130" r="14" fill="url(#ia-node)" />
    <circle cx="505" cy="130" r="5.5" fill="var(--c-neutral-200)" />
    <text x="505" y="104" text-anchor="middle" fill="var(--c-text)" font-size="15" font-style="italic" font-family="KaTeX_Math">
      φ
      <tspan font-size="10" dy="3">A</tspan>
    </text>
    <text x="505" y="156" text-anchor="middle" fill="var(--c-text-dim)" font-size="15" font-style="italic" font-family="KaTeX_Math">A</text>
    <circle cx="575" cy="130" r="14" fill="url(#ia-node)" />
    <circle cx="575" cy="130" r="5.5" fill="var(--c-neutral-200)" />
    <text x="575" y="104" text-anchor="middle" fill="var(--c-text)" font-size="15" font-style="italic" font-family="KaTeX_Math">
      φ
      <tspan font-size="10" dy="3">B</tspan>
    </text>
    <text x="575" y="156" text-anchor="middle" fill="var(--c-text-dim)" font-size="15" font-style="italic" font-family="KaTeX_Math">B</text>
    <text x="537" y="222" text-anchor="middle" fill="var(--c-text-dim)" font-size="13">电场中的 A、B 两点</text>
    <text x="360" y="228" text-anchor="middle" fill="var(--c-text-dim)" font-size="13">两层楼的高度差</text>
  </svg>
</template>
