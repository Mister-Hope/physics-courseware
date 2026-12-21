<!-- 练习页：消声器剖面示意；声波从声源进入，经 a 分成上下两路，在 b 会合 -->
<template>
  <svg viewBox="0 0 400 210" width="360" height="189" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="18" y="30" width="364" height="154" rx="16" fill="var(--c-physics)" opacity="0.045" />
    <rect x="18" y="30" width="364" height="154" rx="16" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" opacity="0.42" />
    <path :d="upper" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
    <path :d="lower" fill="none" stroke="var(--c-physics)" stroke-width="2.4" stroke-linecap="round" />
    <CourseArrow :from="{ x: 30, y: 110 }" :to="{ x: 100, y: 110 }" stroke="var(--c-accent)" :stroke-width="2" :head-size="9" />
    <CourseArrow :from="{ x: 312, y: 110 }" :to="{ x: 382, y: 110 }" stroke="var(--c-text-dim)" :stroke-width="2" :head-size="9" />
    <circle cx="105" cy="110" r="4.6" fill="var(--c-text)" />
    <circle cx="305" cy="110" r="4.6" fill="var(--c-text)" />
    <text x="96" y="92" text-anchor="end" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">a</text>
    <text x="315" y="92" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">b</text>
    <text x="52" y="95" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">声波</text>
  </svg>
</template>

<script setup lang="ts">
const upper = "M 105 110 L 105 62 Q 105 48 119 48 L 291 48 Q 305 48 305 62 L 305 110";
const lower = "M 105 110 L 305 110";
</script>
