<!-- 第 2 页：汽缸同时被压缩（W）和加热（Q），内能上升（ΔU）。step 控制三个箭头依次出现 -->
<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="100 8 290 292" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="压缩并加热汽缸内气体的示意">
    <defs>
      <linearGradient :id="`${uid}-gas`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.22" />
        <stop offset="0.6" stop-color="#3b82f6" stop-opacity="0.1" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient :id="`${uid}-steel`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f1f5f9" stop-opacity="0.7" />
        <stop offset="0.5" stop-color="#94a3b8" stop-opacity="0.55" />
        <stop offset="1" stop-color="#475569" stop-opacity="0.8" />
      </linearGradient>
      <radialGradient :id="`${uid}-mol`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <linearGradient :id="`${uid}-fire`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.55" stop-color="#f97316" />
        <stop offset="1" stop-color="#ef4444" stop-opacity="0.7" />
      </linearGradient>
      <radialGradient :id="`${uid}-glow`">
        <stop offset="0" stop-color="#fb923c" stop-opacity="0.28" />
        <stop offset="1" stop-color="#fb923c" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g stroke="var(--c-text-dim)" stroke-width="2.4" fill="none" stroke-linecap="round">
      <path d="M120 80 L120 236 L300 236 L300 80" />
      <path d="M124 112 L296 112" opacity="0.5" />
    </g>
    <rect x="126" y="114" width="168" height="120" :fill="paint('gas')" />
    <path d="M128 118 L128 230" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round" />
    <rect x="124" y="112" width="172" height="14" rx="3" :fill="paint('steel')" stroke="var(--c-text)" stroke-width="1.6" />
    <g :stroke="paint('steel')" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M210 112 L210 54" />
      <path d="M176 54 L244 54" />
    </g>
    <g :fill="paint('mol')" opacity="0.9">
      <circle cx="146" cy="144" r="3.6" />
      <circle cx="176" cy="144" r="3.6" />
      <circle cx="206" cy="144" r="3.6" />
      <circle cx="236" cy="144" r="3.6" />
      <circle cx="158" cy="160" r="3.6" />
      <circle cx="188" cy="160" r="3.6" />
      <circle cx="218" cy="160" r="3.6" />
      <circle cx="248" cy="160" r="3.6" />
      <circle cx="146" cy="176" r="3.6" />
      <circle cx="176" cy="176" r="3.6" />
      <circle cx="206" cy="176" r="3.6" />
      <circle cx="236" cy="176" r="3.6" />
      <circle cx="158" cy="192" r="3.6" />
      <circle cx="188" cy="192" r="3.6" />
      <circle cx="218" cy="192" r="3.6" />
      <circle cx="146" cy="208" r="3.6" />
      <circle cx="176" cy="208" r="3.6" />
      <circle cx="236" cy="208" r="3.6" />
      <circle cx="158" cy="224" r="3.6" />
      <circle cx="188" cy="224" r="3.6" />
      <circle cx="218" cy="224" r="3.6" />
      <circle cx="248" cy="224" r="3.6" />
    </g>
    <line x1="168" y1="292" x2="252" y2="292" stroke="var(--c-text-dim)" stroke-width="3" stroke-linecap="round" />
    <circle cx="210" cy="270" r="58" :fill="paint('glow')">
      <animate attributeName="opacity" values="0.65;1;0.65" dur="1.8s" repeatCount="indefinite" />
    </circle>
    <g :fill="paint('fire')" opacity="0.9">
      <path d="M174 290 C174 278 182 274 184 258 C186 274 194 278 194 290 Z" />
      <path d="M200 290 C200 272 210 266 212 244 C214 266 224 272 224 290 Z" />
      <path d="M230 290 C230 278 238 274 240 258 C242 274 250 278 250 290 Z" />
    </g>
    <g :class="{ 'ce-hidden': step < 1 }">
      <CourseArrow :from="{ x: 210, y: 16 }" :to="{ x: 210, y: 46 }" stroke="var(--c-velocity)" :stroke-width="3" :head-size="11" />
      <text x="176" y="32" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-velocity)">W</text>
    </g>
    <g :class="{ 'ce-hidden': step < 2 }">
      <path d="M210 232 C200 222 220 216 210 204" fill="none" stroke="var(--c-danger)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4" />
      <path d="M210 204 L210 216 M203 210 L210 202 L217 210" fill="none" stroke="var(--c-danger)" stroke-width="2.4" stroke-linecap="round" />
      <text x="258" y="262" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-danger)">Q</text>
    </g>
    <g :class="{ 'ce-hidden': step < 3 }">
      <CourseArrow :from="{ x: 350, y: 226 }" :to="{ x: 350, y: 150 }" stroke="var(--c-accent)" :stroke-width="3" :head-size="11" />
      <text x="360" y="196" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent)">ΔU</text>
    </g>
    <text x="252" y="106" font-family="KaTeX_Main" font-size="13" fill="var(--c-text-dim)">活塞</text>
    <text x="252" y="196" font-family="KaTeX_Main" font-size="13" fill="var(--c-text-dim)">气体</text>
  </svg>
</template>

<style scoped>
.ce-hidden {
  visibility: hidden;
}
</style>
