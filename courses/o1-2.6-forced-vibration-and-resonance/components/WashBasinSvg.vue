<script setup lang="ts">
// 第 2 页：手摩擦盆耳，盆里的水被激起水花；第 1 击出现波纹与水滴。
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId();

const drops = [
  { x: 322, y: 106, r: 6 },
  { x: 362, y: 78, r: 4 },
  { x: 392, y: 94, r: 5 },
  { x: 424, y: 70, r: 4 },
  { x: 450, y: 106, r: 6 },
  { x: 350, y: 124, r: 3 },
  { x: 405, y: 118, r: 4 },
];
</script>

<template>
  <svg viewBox="0 0 760 300" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`wb26-${uid}-body`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#31496f" />
        <stop offset="0.45" stop-color="#274468" />
        <stop offset="1" stop-color="#13213b" />
      </linearGradient>
      <linearGradient :id="`wb26-${uid}-rim`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3c557c" />
        <stop offset="1" stop-color="#162845" />
      </linearGradient>
      <radialGradient :id="`wb26-${uid}-water`" cx="0.5" cy="0.35" r="0.75">
        <stop offset="0" stop-color="#2f7b9f" />
        <stop offset="0.55" stop-color="#1c5a7c" />
        <stop offset="1" stop-color="#103452" />
      </radialGradient>
      <radialGradient :id="`wb26-${uid}-drop`" cx="35%" cy="28%" r="76%">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.45" stop-color="#d3efff" />
        <stop offset="1" stop-color="#6fb3d6" />
      </radialGradient>
      <clipPath :id="`wb26-${uid}-clip`">
        <ellipse cx="380" cy="151" rx="205" ry="37" />
      </clipPath>
    </defs>
    <ellipse cx="380" cy="281" rx="286" ry="13" fill="#050912" opacity="0.45" />
    <path d="M155 151 C 173 236 238 286 380 286 C 522 286 587 236 605 151 Z" :fill="`url(#wb26-${uid}-body)`" stroke="#7192c2" stroke-width="3" />
    <path d="M185 196 C 214 250 260 276 380 280" fill="none" stroke="#8eaee0" stroke-width="3" opacity="0.22" stroke-linecap="round" />
    <ellipse cx="380" cy="151" rx="231" ry="47" :fill="`url(#wb26-${uid}-rim)`" stroke="#6e90bd" stroke-width="3" />
    <ellipse cx="380" cy="151" rx="205" ry="37" :fill="`url(#wb26-${uid}-water)`" stroke="#9dc3ec" stroke-width="2" opacity="0.95" />
    <ellipse cx="380" cy="145" rx="164" ry="20" fill="#b3d6f7" opacity="0.1" />
    <ellipse cx="330" cy="138" rx="92" ry="7" fill="#e6f4ff" opacity="0.08" />
    <path d="M 214 130 Q 290 121 380 121" fill="none" stroke="#cfeaff" stroke-width="1.8" opacity="0.25" stroke-linecap="round" />
    <path d="M 149 148 C 128 132 128 110 152 105 C 167 102 177 110 177 121" fill="none" stroke="#6e90bd" stroke-width="6" stroke-linecap="round" />
    <path d="M 611 148 C 632 132 632 110 608 105 C 593 102 583 110 583 121" fill="none" stroke="#6e90bd" stroke-width="6" stroke-linecap="round" />
    <g v-if="step >= 1" :clip-path="`url(#wb26-${uid}-clip)`" fill="none" stroke="#d9edff">
      <ellipse cx="380" cy="153" rx="56" ry="10" stroke-width="2.4" opacity="0.72" />
      <ellipse cx="380" cy="153" rx="116" ry="20" stroke-width="2.2" opacity="0.47" />
      <ellipse cx="380" cy="153" rx="178" ry="31" stroke-width="2" opacity="0.28" />
    </g>
    <g v-if="step >= 2">
      <path
        d="M 344 148 Q 322 118 303 108 M 380 144 Q 376 100 381 73 M 416 148 Q 438 118 457 108"
        fill="none"
        stroke="#c9e8ff"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.8"
      />
      <circle v-for="d in drops" :key="`${d.x}-${d.y}`" :cx="d.x" :cy="d.y" :r="d.r" :fill="`url(#wb26-${uid}-drop)`" opacity="0.95" />
    </g>
    <text x="112" y="100" font-family="KaTeX_Main" font-size="22" fill="var(--c-text-dim)">盆耳</text>
  </svg>
</template>
