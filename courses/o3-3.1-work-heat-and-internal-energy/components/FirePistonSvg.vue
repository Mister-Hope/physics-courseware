<!-- 第 2 页：空气压缩引火仪。pressed 时活塞压下、硝化棉被点燃 -->
<template>
  <svg viewBox="78 40 204 230" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`${uid}-tube`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#94a3b8" stop-opacity="0.28" />
        <stop offset="0.5" stop-color="#e2e8f0" stop-opacity="0.16" />
        <stop offset="1" stop-color="#64748b" stop-opacity="0.28" />
      </linearGradient>
      <linearGradient :id="`${uid}-metal`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5d28a" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a16207" />
      </linearGradient>
      <radialGradient :id="`${uid}-fire`">
        <stop offset="0" stop-color="#fff7cc" />
        <stop offset="0.45" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0.35" />
      </radialGradient>
      <radialGradient :id="`${uid}-glow`">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.38" />
        <stop offset="0.6" stop-color="#f59e0b" stop-opacity="0.16" />
        <stop offset="1" stop-color="#f59e0b" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="94" y1="256" x2="226" y2="256" stroke="var(--c-text-dim)" stroke-width="2" opacity=".5" />
    <rect x="110" y="76" width="100" height="176" rx="20" :fill="paint('tube')" />
    <path d="M118 112 L118 232" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3" stroke-linecap="round" />
    <path d="M110 250 L110 92" fill="none" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" />
    <path d="M210 250 L210 92" fill="none" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" />
    <path d="M104 250 L216 250" fill="none" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" />
    <circle cx="160" cy="238" r="8" fill="var(--c-text)" opacity=".6" />
    <circle cx="148" cy="242" r="5" fill="var(--c-text)" opacity=".5" />
    <circle cx="172" cy="242" r="5" fill="var(--c-text)" opacity=".5" />
    <g v-if="pressed">
      <circle cx="160" cy="230" r="40" :fill="paint('glow')">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.3s" repeatCount="indefinite" />
      </circle>
      <path d="M160 234 Q149 217 160 202 Q168 215 166 225 Q174 213 178 223 Q178 232 168 236 Z" :fill="paint('fire')" opacity=".92" />
      <path d="M160 234 Q155 223 161 214 Q166 223 164 232 Z" fill="var(--c-accent)" opacity=".9" />
    </g>
    <g style="transition: transform 0.32s ease">
      <g :transform="pressed ? 'translate(0 78)' : undefined">
        <rect x="110" y="118" width="100" height="12" rx="2" :fill="paint('metal')" stroke="rgba(255,255,255,0.28)" stroke-width="0.8" />
        <rect x="154" y="66" width="12" height="52" rx="3" fill="var(--c-text-dim)" opacity=".5" />
        <rect x="136" y="54" width="48" height="9" rx="4" :fill="paint('metal')" />
      </g>
    </g>
    <g v-if="pressed">
      <CourseArrow :from="{ x: 250, y: 128 }" :to="{ x: 250, y: 194 }" stroke="var(--c-accent)" :stroke-width="3" :head-size="9" />
    </g>
    <text x="220" :y="pressed ? 222 : 142" font-size="12" fill="var(--c-text-dim)">活塞</text>
    <text x="92" y="184" font-size="12" text-anchor="end" fill="var(--c-text-dim)">筒</text>
    <text x="232" y="246" font-size="12" fill="var(--c-text-dim)">硝化棉</text>
  </svg>
</template>

<script setup lang="ts">
import { useId } from "vue";

const { pressed = false } = defineProps<{ pressed?: boolean }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>
