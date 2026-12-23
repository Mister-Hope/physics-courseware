<!-- 封面装饰：电子波穿过晶体，在荧光屏上形成衍射圆环（示意） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 340 210" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-atom`" cx="0.36" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.52" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient :id="`${uid}-screen-glow`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.2" />
        <stop offset="0.65" stop-color="#60a5fa" stop-opacity="0.06" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-glow`" x="-40%" y="-100%" width="180%" height="300%">
        <feGaussianBlur stdDeviation="2.1" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g :filter="paint('glow')">
      <path d="M 12 105 q 9 -15 18 0 t 18 0 t 18 0 t 18 0" fill="none" stroke="var(--c-physics)" stroke-width="2.2" stroke-linecap="round" />
      <line x1="84" y1="105" x2="128" y2="105" stroke="var(--c-physics)" stroke-width="2" stroke-linecap="round" opacity="0.55" />
    </g>
    <g :fill="paint('atom')" stroke="var(--c-physics)" stroke-width="1.4">
      <circle cx="140" cy="93" r="3.2" />
      <circle cx="152" cy="93" r="3.2" />
      <circle cx="164" cy="93" r="3.2" />
      <circle cx="140" cy="105" r="3.2" />
      <circle cx="152" cy="105" r="3.2" />
      <circle cx="164" cy="105" r="3.2" />
      <circle cx="140" cy="117" r="3.2" />
      <circle cx="152" cy="117" r="3.2" />
      <circle cx="164" cy="117" r="3.2" />
    </g>
    <g stroke="var(--c-physics)" stroke-width="1.4" opacity="0.45">
      <line x1="172" y1="105" x2="274" y2="64" />
      <line x1="172" y1="105" x2="282" y2="105" />
      <line x1="172" y1="105" x2="274" y2="146" />
    </g>
    <circle cx="282" cy="105" r="62" :fill="paint('screen-glow')" />
    <g :filter="paint('glow')">
      <circle cx="282" cy="105" r="52" fill="none" stroke="var(--c-accent-2)" stroke-width="1.3" opacity="0.55">
        <animate attributeName="opacity" values="0.42;0.64;0.42" dur="3.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="282" cy="105" r="37" fill="none" stroke="var(--c-physics)" stroke-width="1.5" opacity="0.7">
        <animate attributeName="opacity" values="0.56;0.82;0.56" dur="3.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="282" cy="105" r="20" fill="none" stroke="var(--c-physics)" stroke-width="1.7" opacity="0.85" />
      <circle cx="282" cy="105" r="4" fill="var(--c-accent)" />
    </g>
  </svg>
</template>
