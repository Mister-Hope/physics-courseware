<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <!-- 第 1 页封面装饰：左侧铀核裂变（一个大核分成两块，放出中子），右侧两个轻核聚合成一个较重的核 -->
  <svg viewBox="0 0 286 126" width="276" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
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
      <radialGradient :id="`${uid}-proton`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.5" stop-color="#f87171" />
        <stop offset="1" stop-color="#991b1b" />
      </radialGradient>
      <radialGradient :id="`${uid}-neutron`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="0.65" stop-color="#e2a846" stop-opacity="0.08" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo-blue`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.28" />
        <stop offset="0.65" stop-color="#60a5fa" stop-opacity="0.07" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="286" height="126">
        <feGaussianBlur stdDeviation="1.8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <circle cx="54" cy="72" r="33" :fill="paint('halo')" opacity="0.7">
      <animate attributeName="opacity" values="0.45;0.85;0.45" dur="3.8s" repeatCount="indefinite" />
    </circle>
    <circle cx="54" cy="72" r="24" fill="none" stroke="var(--c-accent)" stroke-width="1" stroke-dasharray="3 5" opacity="0.3">
      <animateTransform attributeName="transform" type="rotate" from="0 54 72" to="360 54 72" dur="20s" repeatCount="indefinite" />
    </circle>
    <circle cx="54" cy="72" r="16" :fill="paint('gold')" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="48" cy="68" r="3" :fill="paint('proton')" />
    <circle cx="60" cy="69" r="3" :fill="paint('neutron')" />
    <circle cx="54" cy="78" r="3" :fill="paint('neutron')" />
    <g :filter="paint('glow')">
      <CourseArrow :from="{ x: 68, y: 64 }" :to="{ x: 94, y: 46 }" stroke="var(--c-accent)" stroke-width="1.8" />
      <CourseArrow :from="{ x: 68, y: 80 }" :to="{ x: 94, y: 98 }" stroke="var(--c-accent)" stroke-width="1.8" />
    </g>
    <ellipse cx="105" cy="42" rx="20" ry="18" :fill="paint('halo-blue')" opacity="0.65" />
    <ellipse cx="105" cy="102" rx="20" ry="18" :fill="paint('halo-blue')" opacity="0.65" />
    <ellipse cx="105" cy="42" rx="9" ry="8" :fill="paint('blue')" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <ellipse cx="105" cy="102" rx="9" ry="8" :fill="paint('blue')" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <circle cx="80" cy="94" r="2.4" fill="var(--c-velocity)" />
    <circle cx="88" cy="82" r="2.4" fill="var(--c-velocity)" />
    <circle cx="78" cy="50" r="2.4" fill="var(--c-velocity)" />
    <line x1="136" y1="18" x2="136" y2="108" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.22" />
    <circle cx="180" cy="44" r="18" :fill="paint('halo-blue')" opacity="0.65" />
    <circle cx="180" cy="84" r="18" :fill="paint('halo-blue')" opacity="0.65" />
    <circle cx="180" cy="44" r="8.5" :fill="paint('blue')" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <circle cx="180" cy="84" r="8.5" :fill="paint('blue')" stroke="var(--c-accent-2)" stroke-width="1.8" />
    <circle cx="178" cy="42" r="2.2" :fill="paint('proton')" />
    <circle cx="183" cy="46" r="2.2" :fill="paint('neutron')" />
    <circle cx="178" cy="82" r="2.2" :fill="paint('proton')" />
    <circle cx="183" cy="86" r="2.2" :fill="paint('neutron')" />
    <g :filter="paint('glow')">
      <CourseArrow :from="{ x: 190, y: 48 }" :to="{ x: 226, y: 60 }" stroke="var(--c-accent-2)" stroke-width="1.8" />
      <CourseArrow :from="{ x: 190, y: 80 }" :to="{ x: 226, y: 68 }" stroke="var(--c-accent-2)" stroke-width="1.8" />
    </g>
    <circle cx="242" cy="64" r="30" :fill="paint('halo')" opacity="0.7">
      <animate attributeName="opacity" values="0.45;0.85;0.45" dur="4.4s" repeatCount="indefinite" />
    </circle>
    <circle cx="242" cy="64" r="13" :fill="paint('gold')" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="237" cy="60" r="2.6" :fill="paint('proton')" />
    <circle cx="247" cy="62" r="2.6" :fill="paint('neutron')" />
    <circle cx="241" cy="70" r="2.6" :fill="paint('neutron')" />
    <g :filter="paint('glow')">
      <line x1="242" y1="51" x2="242" y2="38" stroke="var(--c-accent)" stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
      <line x1="255" y1="64" x2="268" y2="64" stroke="var(--c-accent)" stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
      <line x1="242" y1="77" x2="242" y2="90" stroke="var(--c-accent)" stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
      <line x1="229" y1="64" x2="216" y2="64" stroke="var(--c-accent)" stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
    </g>
  </svg>
</template>
