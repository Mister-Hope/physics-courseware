<!-- 4.4 封面装饰：氢原子（原子核 + 三条轨道）与右侧的分立谱线（纯装饰，无文字语义） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 380 230" width="330" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-core`" cx="0.36" cy="0.3" r="0.75">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.55" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient :id="`${uid}-core-halo`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.34" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-glow`" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="108" cy="118" r="24" :fill="paint('core-halo')" />
    <circle cx="108" cy="118" r="7.5" :fill="paint('core')" />
    <g transform="rotate(-24 108 118)">
      <ellipse cx="108" cy="118" rx="40" ry="17" fill="none" stroke="var(--c-accent)" stroke-width="1.3" opacity="0.55" />
      <ellipse cx="108" cy="118" rx="68" ry="30" fill="none" stroke="var(--c-accent-2)" stroke-width="1.2" opacity="0.45" />
      <ellipse cx="108" cy="118" rx="96" ry="42" fill="none" stroke="var(--c-physics)" stroke-width="1.1" opacity="0.35" />
      <g :filter="paint('glow')">
        <circle cx="147.1" cy="114.5" r="3.4" fill="var(--c-accent)" />
        <circle cx="44.1" cy="107.7" r="3.1" fill="var(--c-accent-2)" />
        <circle cx="19" cy="133.7" r="2.9" fill="var(--c-physics)" />
      </g>
    </g>
    <path d="M 196 104 C 214 114 208 142 230 152" fill="none" stroke="var(--c-accent)" stroke-width="1.5" stroke-linecap="round" opacity="0.3" />
    <path d="M 196 124 C 216 134 212 158 234 166" fill="none" stroke="var(--c-accent-2)" stroke-width="1.3" stroke-linecap="round" opacity="0.25" />
    <line x1="232" y1="198" x2="358" y2="198" stroke="var(--c-border)" stroke-width="1.2" />
    <g :filter="paint('glow')">
      <rect x="241" y="118" width="10" height="80" rx="5" fill="var(--c-danger)" opacity="0.16" />
      <rect x="244.5" y="118" width="3" height="80" rx="1.5" fill="var(--c-danger)" />
      <rect x="271" y="138" width="10" height="60" rx="5" fill="var(--c-physics)" opacity="0.16" />
      <rect x="274.5" y="138" width="3" height="60" rx="1.5" fill="var(--c-physics)" />
      <rect x="299" y="156" width="10" height="42" rx="5" fill="var(--c-accent-2)" opacity="0.16" />
      <rect x="302.5" y="156" width="3" height="42" rx="1.5" fill="var(--c-accent-2)" />
      <rect x="327" y="168" width="10" height="30" rx="5" fill="var(--c-hint-important)" opacity="0.16" />
      <rect x="330.5" y="168" width="3" height="30" rx="1.5" fill="var(--c-hint-important)" />
    </g>
  </svg>
</template>
