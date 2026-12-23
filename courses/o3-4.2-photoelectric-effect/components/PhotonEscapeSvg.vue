<!-- 第 10–11 页：光子被电子吸收，电子克服逸出功逸出 -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 420 240" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-metal`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgba(148, 163, 184, 0.3)" />
        <stop offset="7%" stop-color="#cbd5e1" stop-opacity="0.55" />
        <stop offset="50%" stop-color="rgba(148, 163, 184, 0.16)" />
        <stop offset="100%" stop-color="rgba(148, 163, 184, 0.07)" />
      </linearGradient>
      <linearGradient :id="`${uid}-photon`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <radialGradient :id="`${uid}-electron`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient :id="`${uid}-e-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.3" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="34" y="150" width="352" height="66" rx="6" :fill="paint('metal')" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <text x="60" y="196" font-size="13" fill="var(--c-text-dim)">金属</text>
    <path d="M 20 44 Q 44 28 68 44 T 116 44 T 156 56" fill="none" stroke="var(--c-accent)" stroke-width="7" stroke-linecap="round" opacity="0.13" />
    <path d="M 20 44 Q 44 28 68 44 T 116 44 T 156 56" fill="none" :stroke="paint('photon')" stroke-width="2.2" stroke-linecap="round" />
    <path d="M 156 56 L 190 142" fill="none" stroke="var(--c-accent)" stroke-width="6" stroke-linecap="round" opacity="0.12" />
    <path d="M 156 56 L 190 142" fill="none" :stroke="paint('photon')" stroke-width="2.2" stroke-linecap="round" />
    <path d="M 190 142 L 176 134 M 190 142 L 180 128" fill="none" stroke="var(--c-accent)" stroke-width="2" stroke-linecap="round" />
    <text x="40" y="26" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-accent)">hν</text>
    <circle cx="196" cy="176" r="21" :fill="paint('e-halo')" />
    <circle cx="196" cy="176" r="9" :fill="paint('electron')" stroke="var(--c-velocity)" stroke-width="1.6" />
    <text x="196" y="180" font-family="KaTeX_Main" font-size="11" fill="var(--c-velocity)" text-anchor="middle">e</text>
    <path d="M 196 150 L 196 96" fill="none" stroke="var(--c-velocity)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="7 5" />
    <path d="M 196 96 L 189 108 M 196 96 L 203 108" fill="none" stroke="var(--c-velocity)" stroke-width="2.2" stroke-linecap="round" />
    <circle cx="196" cy="82" r="19" :fill="paint('e-halo')" />
    <circle cx="196" cy="82" r="8" :fill="paint('electron')" stroke="var(--c-velocity)" stroke-width="1.6" />
    <line x1="34" y1="150" x2="386" y2="150" stroke="var(--c-text)" stroke-width="1.6" />
    <line x1="286" y1="150" x2="286" y2="176" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M 286 150 L 286 176 M 280 158 L 286 150 L 292 158" fill="none" stroke="var(--c-accent)" stroke-width="1.4" />
    <text x="296" y="170" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-accent)">W<tspan font-size="11" dy="4">0</tspan></text>
    <text x="212" y="70" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-velocity)">E<tspan font-size="11" dy="4">k</tspan></text>
  </svg>
</template>
