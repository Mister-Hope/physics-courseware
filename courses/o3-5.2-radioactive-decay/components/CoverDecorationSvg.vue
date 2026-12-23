<!-- 封面装饰：原子核放出 α 粒子，右下角是剩余原子核数随时间的衰减曲线 -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 340 210" width="300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.32" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-alpha-aura`">
        <stop offset="0" stop-color="#22d3ee" stop-opacity="0.3" />
        <stop offset="1" stop-color="#22d3ee" stop-opacity="0" />
      </radialGradient>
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
      <filter :id="`${uid}-curve-glow`" x="-20%" y="-30%" width="140%" height="170%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <!-- 母核光晕 -->
    <circle cx="92" cy="108" r="66" :fill="paint('glow')" />
    <!-- 母核 -->
    <g stroke="var(--c-bg)" stroke-width="1.2">
      <circle cx="78" cy="94" r="14" :fill="paint('proton')" />
      <circle cx="99" cy="90" r="13" :fill="paint('neutron')" />
      <circle cx="88" cy="112" r="13" :fill="paint('neutron')" />
      <circle cx="108" cy="109" r="12" :fill="paint('proton')" />
      <circle cx="70" cy="112" r="11" :fill="paint('proton')" />
      <circle cx="94" cy="126" r="10" :fill="paint('neutron')" />
    </g>
    <!-- α 粒子 -->
    <circle cx="243" cy="71" r="30" :fill="paint('alpha-aura')" />
    <g stroke="var(--c-bg)" stroke-width="1">
      <circle cx="232" cy="70" r="7.5" :fill="paint('proton')" />
      <circle cx="246" cy="64" r="7" :fill="paint('neutron')" />
      <circle cx="241" cy="78" r="6.5" :fill="paint('proton')" />
      <circle cx="254" cy="75" r="6.5" :fill="paint('neutron')" />
    </g>
    <text x="262" y="62" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-physics)">α</text>
    <path d="M 128 92 C 160 62 186 52 216 62" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="5 6" stroke-linecap="round">
      <animate attributeName="stroke-dashoffset" from="0" to="-44" dur="2.6s" repeatCount="indefinite" />
    </path>
    <!-- 衰减曲线 -->
    <g :filter="paint('curve-glow')">
      <path
        d="M 150 150 C 168 150 178 174 198 180 C 226 188 262 189 310 189"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.8"
      />
      <circle cx="236" cy="185" r="3.5" fill="var(--c-accent)">
        <animate attributeName="r" values="3.5;5;3.5" dur="2.8s" repeatCount="indefinite" />
      </circle>
    </g>
  </svg>
</template>
