<!-- 5.3 封面装饰：左侧为核子凭借核力聚集成的原子核（质子红、中子灰，外圈虚线示意核力作用范围）；右侧为比结合能曲线的抽象外形（纯装饰，无文字语义） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 380 230" width="330" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-proton`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.42" stop-color="#f87171" />
        <stop offset="1" stop-color="#991b1b" />
      </radialGradient>
      <radialGradient :id="`${uid}-neutron`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0.35" stop-color="#e2a846" stop-opacity="0.22" />
        <stop offset="0.72" stop-color="#e2a846" stop-opacity="0.06" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-gold`" cx="0.35" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient :id="`${uid}-blue`" cx="0.35" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <filter :id="`${uid}-glow`" x="-20%" y="-60%" width="140%" height="220%">
        <feGaussianBlur stdDeviation="1.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="106" cy="114" r="76" fill="none" stroke="var(--c-accent)" stroke-width="1.2" stroke-dasharray="6 7" opacity="0.26">
      <animateTransform attributeName="transform" type="rotate" from="0 106 114" to="360 106 114" dur="26s" repeatCount="indefinite" />
    </circle>
    <g>
      <circle cx="106" cy="114" r="72" :fill="paint('halo')" />
      <g stroke="#ffffff" stroke-opacity="0.18" stroke-width="1">
        <circle cx="84" cy="84" r="15" :fill="paint('proton')" />
        <circle cx="130" cy="88" r="15" :fill="paint('neutron')" />
        <circle cx="64" cy="114" r="15" :fill="paint('neutron')" />
        <circle cx="106" cy="114" r="15" :fill="paint('proton')" />
        <circle cx="148" cy="120" r="15" :fill="paint('neutron')" />
        <circle cx="84" cy="144" r="15" :fill="paint('proton')" />
        <circle cx="128" cy="146" r="15" :fill="paint('neutron')" />
      </g>
    </g>
    <line x1="204" y1="196" x2="362" y2="196" stroke="var(--c-border)" stroke-width="1.2" />
    <line x1="204" y1="196" x2="204" y2="54" stroke="var(--c-border)" stroke-width="1.2" />
    <polyline
      points="210,190 222,148 236,86 254,68 276,76 300,92 330,106 356,118"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.85"
      :filter="paint('glow')"
    />
    <circle cx="254" cy="68" r="14" :fill="paint('halo')" />
    <circle cx="254" cy="68" r="5" :fill="paint('gold')" />
    <circle cx="222" cy="148" r="3.4" :fill="paint('blue')" opacity="0.8" />
    <circle cx="330" cy="106" r="3.4" :fill="paint('blue')" opacity="0.8" />
  </svg>
</template>
