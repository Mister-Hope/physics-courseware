<!-- 5.5 封面装饰：对撞机里两束高能粒子迎面碰撞后飞出的径迹——中心为碰撞点，外圈虚线是探测器，弯曲的径迹示意带电粒子在磁场中的偏转（纯装饰，无文字语义） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 380 230" width="390" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.22" />
        <stop offset="0.5" stop-color="#e2a846" stop-opacity="0.08" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-flash`">
        <stop offset="0" stop-color="#fff7d6" stop-opacity="0.98" />
        <stop offset="0.3" stop-color="#e2a846" stop-opacity="0.55" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-gold`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#fff6cf" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#8a4b08" />
      </radialGradient>
      <radialGradient :id="`${uid}-blue`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.45" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient :id="`${uid}-teal`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#ccfbf1" />
        <stop offset="0.45" stop-color="#2dd4bf" />
        <stop offset="1" stop-color="#0f766e" />
      </radialGradient>
      <filter :id="`${uid}-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="380" height="230">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="190" cy="115" r="84" :fill="paint('halo')" opacity="0.6">
      <animate attributeName="opacity" values="0.45;0.85;0.45" dur="4.2s" repeatCount="indefinite" />
    </circle>
    <circle cx="190" cy="115" r="102" fill="none" stroke="var(--c-border)" stroke-width="1.4" stroke-dasharray="7 8" opacity="0.9">
      <animateTransform attributeName="transform" type="rotate" from="0 190 115" to="360 190 115" dur="38s" repeatCount="indefinite" />
    </circle>
    <circle cx="190" cy="115" r="70" fill="none" stroke="var(--c-border-glow)" stroke-width="1.2" opacity="0.45" />
    <line x1="58" y1="115" x2="176" y2="115" stroke="var(--c-border-glow)" stroke-width="1.6" stroke-dasharray="5 7" opacity="0.8">
      <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" />
    </line>
    <line x1="322" y1="115" x2="204" y2="115" stroke="var(--c-border-glow)" stroke-width="1.6" stroke-dasharray="5 7" opacity="0.8">
      <animate attributeName="stroke-dashoffset" from="0" to="24" dur="2.4s" repeatCount="indefinite" />
    </line>
    <circle cx="190" cy="115" r="26" :fill="paint('flash')">
      <animate attributeName="r" values="18;30;18" dur="2.6s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.85;0.35;0.85" dur="2.6s" repeatCount="indefinite" />
    </circle>
    <g :filter="paint('glow')">
      <path d="M190 115 C 216 100 240 82 250 52" fill="none" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
      <path d="M190 115 C 222 128 244 142 252 168" fill="none" stroke="var(--c-accent-2)" stroke-width="2.6" stroke-linecap="round" />
      <path d="M190 115 C 168 138 146 156 124 176" fill="none" stroke="var(--c-physics)" stroke-width="2.4" stroke-linecap="round" opacity="0.95" />
      <path d="M190 115 C 164 96 138 80 118 60" fill="none" stroke="var(--c-accent)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
      <path d="M190 115 C 206 76 208 50 214 26" fill="none" stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round" opacity="0.65" />
      <path d="M190 115 C 158 120 128 118 102 102" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-linecap="round" opacity="0.6" />
    </g>
    <circle cx="190" cy="115" r="16" fill="var(--c-accent)" opacity="0.15" />
    <circle cx="190" cy="115" r="6" :fill="paint('gold')" stroke="#fff7d6" stroke-width="1" />
    <g>
      <circle cx="250" cy="52" r="10" fill="var(--c-accent)" opacity="0.16" />
      <circle cx="124" cy="176" r="10" fill="var(--c-physics)" opacity="0.16" />
      <circle cx="118" cy="60" r="8" fill="var(--c-accent)" opacity="0.14" />
      <circle cx="250" cy="52" r="3.8" :fill="paint('gold')" />
      <circle cx="124" cy="176" r="3.8" :fill="paint('teal')" />
      <circle cx="118" cy="60" r="3" fill="var(--c-accent)" opacity="0.8" />
      <circle cx="214" cy="26" r="8" fill="var(--c-accent-2)" opacity="0.14" />
      <circle cx="102" cy="102" r="7" fill="var(--c-neutral-300)" opacity="0.1" />
      <circle cx="252" cy="168" r="10" fill="var(--c-accent-2)" opacity="0.16" />
      <circle cx="214" cy="26" r="3.2" :fill="paint('blue')" />
      <circle cx="102" cy="102" r="2.6" fill="var(--c-neutral-300)" opacity="0.8" />
      <circle cx="252" cy="168" r="3.8" :fill="paint('blue')" />
    </g>
  </svg>
</template>
