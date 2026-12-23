<!-- 练习页：消声器剖面示意；声波从声源进入，经 a 分成上下两路，在 b 会合 -->
<template>
  <svg viewBox="0 0 400 210" width="360" height="189" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="o134-muffler-shell" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1e3a8a" stop-opacity="0.24" />
        <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.08" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.24" />
      </linearGradient>
      <radialGradient id="o134-muffler-node" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="1" stop-color="#1e293b" />
      </radialGradient>
    </defs>
    <rect x="18" y="30" width="364" height="154" rx="16" fill="url(#o134-muffler-shell)" />
    <rect x="24" y="36" width="352" height="142" rx="12" fill="none" stroke="#93c5fd" stroke-width="6" opacity="0.08" />
    <rect x="18" y="30" width="364" height="154" rx="16" fill="none" stroke="var(--c-text-dim)" stroke-width="1.8" opacity="0.55" />
    <path :d="upper" fill="none" stroke="var(--c-accent)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.12" />
    <path :d="lower" fill="none" stroke="var(--c-physics)" stroke-width="9" stroke-linecap="round" opacity="0.12" />
    <path :d="upper" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    <path :d="lower" fill="none" stroke="var(--c-physics)" stroke-width="2.4" stroke-linecap="round" />
    <CourseArrow :from="{ x: 30, y: 110 }" :to="{ x: 100, y: 110 }" stroke="var(--c-accent)" :stroke-width="2" :head-size="9" />
    <CourseArrow :from="{ x: 312, y: 110 }" :to="{ x: 382, y: 110 }" stroke="var(--c-text-dim)" :stroke-width="2" :head-size="9" />
    <g>
      <circle cx="105" cy="110" r="10" fill="#e2a846" opacity="0.16" />
      <circle cx="105" cy="110" r="6.5" fill="url(#o134-muffler-node)" stroke="#fde68a" stroke-width="1.3" />
      <circle cx="103.4" cy="108.4" r="1.4" fill="#fffbeb" opacity="0.8" />
    </g>
    <g>
      <circle cx="305" cy="110" r="10" fill="#93c5fd" opacity="0.16" />
      <circle cx="305" cy="110" r="6.5" fill="url(#o134-muffler-node)" stroke="#dbeafe" stroke-width="1.3" />
      <circle cx="303.4" cy="108.4" r="1.4" fill="#ffffff" opacity="0.8" />
    </g>
    <text x="96" y="92" text-anchor="end" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">a</text>
    <text x="315" y="92" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">b</text>
    <text x="52" y="95" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">声波</text>
  </svg>
</template>

<script setup lang="ts">
const upper = "M 105 110 L 105 62 Q 105 48 119 48 L 291 48 Q 305 48 305 62 L 305 110";
const lower = "M 105 110 L 305 110";
</script>
