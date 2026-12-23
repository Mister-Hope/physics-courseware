<!-- 5.1 氦核的组成：2 个质子（红）与 2 个中子（青）组成 ⁴₂He -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 420 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-proton`" cx="0.35" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.5" stop-color="#f87171" />
        <stop offset="1" stop-color="#991b1b" />
      </radialGradient>
      <radialGradient :id="`${uid}-neutron`" cx="0.35" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#a5f3fc" />
        <stop offset="0.5" stop-color="#22d3ee" />
        <stop offset="1" stop-color="#0e7490" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.18" />
        <stop offset="0.65" stop-color="#e2a846" stop-opacity="0.07" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle cx="210" cy="136" r="100" fill="none" stroke="var(--c-border)" stroke-width="1.2" stroke-dasharray="4 7" />
    <circle cx="210" cy="136" r="96" :fill="paint('halo')" />
    <circle cx="179" cy="110" r="30" :fill="paint('proton')" stroke="var(--c-bg)" stroke-width="2.5" />
    <circle cx="241" cy="110" r="30" :fill="paint('proton')" stroke="var(--c-bg)" stroke-width="2.5" />
    <circle cx="179" cy="164" r="30" :fill="paint('neutron')" stroke="var(--c-bg)" stroke-width="2.5" />
    <circle cx="241" cy="164" r="30" :fill="paint('neutron')" stroke="var(--c-bg)" stroke-width="2.5" />
    <text x="179" y="118" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-bg)">p</text>
    <text x="241" y="118" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-bg)">p</text>
    <text x="179" y="172" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-bg)">n</text>
    <text x="241" y="172" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-bg)">n</text>
    <circle cx="143" cy="256" r="7" :fill="paint('proton')" />
    <text x="156" y="262" font-size="15" fill="var(--c-text-dim)">质子</text>
    <circle cx="247" cy="256" r="7" :fill="paint('neutron')" />
    <text x="260" y="262" font-size="15" fill="var(--c-text-dim)">中子</text>
  </svg>
</template>
