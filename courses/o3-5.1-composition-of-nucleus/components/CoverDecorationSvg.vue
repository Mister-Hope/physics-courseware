<!-- 封面装饰：原子核与三条射线（α 向上弯、β 向下弯、γ 画成波浪线） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 340 210" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-proton`" cx="0.35" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.52" stop-color="#f87171" />
        <stop offset="1" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient :id="`${uid}-neutron`" cx="0.35" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#a5f3fc" />
        <stop offset="0.52" stop-color="#22d3ee" />
        <stop offset="1" stop-color="#0e7490" />
      </radialGradient>
      <radialGradient :id="`${uid}-core-glow`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.22" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-ray-glow`" x="-15%" y="-30%" width="130%" height="160%">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g :filter="paint('ray-glow')">
      <path d="M 178 92 C 146 66 100 54 44 42" fill="none" stroke="var(--c-accent)" stroke-width="2.2" stroke-linecap="round" />
      <path d="M 180 120 C 148 148 104 162 46 178" fill="none" stroke="var(--c-velocity)" stroke-width="2.2" stroke-linecap="round" />
      <path
        d="M 176 106 q -5 -9 -10 0 q -5 9 -10 0 q -5 -9 -10 0 q -5 9 -10 0 q -5 -9 -10 0 q -5 9 -10 0 q -5 -9 -10 0 q -5 9 -10 0 q -5 -9 -10 0 q -5 9 -10 0 q -5 -9 -10 0 q -5 9 -10 0"
        fill="none"
        stroke="var(--c-text-dim)"
        stroke-width="1.8"
        stroke-linecap="round"
        opacity="0.85"
      />
    </g>
    <text x="22" y="38" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-accent)">α</text>
    <text x="22" y="190" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-velocity)">β</text>
    <text x="22" y="100" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text-dim)">γ</text>
    <circle cx="204" cy="110" r="72" fill="none" stroke="var(--c-accent)" stroke-width="1" stroke-dasharray="3 7" opacity="0.35" />
    <circle cx="204" cy="110" r="62" :fill="paint('core-glow')" />
    <circle cx="188" cy="94" r="15" :fill="paint('proton')" stroke="var(--c-bg)" stroke-width="2" />
    <circle cx="218" cy="94" r="15" :fill="paint('neutron')" stroke="var(--c-bg)" stroke-width="2" />
    <circle cx="182" cy="120" r="15" :fill="paint('neutron')" stroke="var(--c-bg)" stroke-width="2" />
    <circle cx="212" cy="120" r="15" :fill="paint('proton')" stroke="var(--c-bg)" stroke-width="2" />
    <circle cx="198" cy="144" r="15" :fill="paint('proton')" stroke="var(--c-bg)" stroke-width="2" />
    <circle cx="226" cy="138" r="15" :fill="paint('neutron')" stroke="var(--c-bg)" stroke-width="2" />
  </svg>
</template>
