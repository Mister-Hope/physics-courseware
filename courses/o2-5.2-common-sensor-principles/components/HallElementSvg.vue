<script setup lang="ts">
import { useId } from "vue";

// P14 霍尔元件：半导体薄片，E、F 间通电流 I，B 垂直穿过薄片，M、N 两电极间得到霍尔电压 U_H。
const uid = useId();
</script>

<template>
  <svg viewBox="0 0 440 280" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="霍尔元件示意图">
    <defs>
      <linearGradient :id="`hale-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#182746" />
        <stop offset="0.55" stop-color="#101a32" />
        <stop offset="1" stop-color="#080d1b" />
      </linearGradient>
      <radialGradient :id="`hale-${uid}-warm`" cx="0.16" cy="0.18" r="0.9">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.15" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`hale-${uid}-cool`" cx="0.86" cy="0.84" r="0.72">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.2" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`hale-${uid}-plate`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#536b90" />
        <stop offset="0.35" stop-color="#2c405f" />
        <stop offset="0.7" stop-color="#182a47" />
        <stop offset="1" stop-color="#101c31" />
      </linearGradient>
      <linearGradient :id="`hale-${uid}-metal`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0c2" />
        <stop offset="0.38" stop-color="#e2a846" />
        <stop offset="0.72" stop-color="#9a6b2b" />
        <stop offset="1" stop-color="#5d3e17" />
      </linearGradient>
      <linearGradient :id="`hale-${uid}-silver`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f0f5ff" />
        <stop offset="0.5" stop-color="#9aa9c4" />
        <stop offset="1" stop-color="#4b5b77" />
      </linearGradient>
      <filter :id="`hale-${uid}-blue`" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`hale-${uid}-gold`" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`hale-${uid}-shadow`" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#02040a" flood-opacity="0.6" />
      </filter>
    </defs>
    <rect x="1" y="1" width="438" height="278" rx="18" fill="url(#hale-bg)" stroke="#2a3a5a" stroke-width="1.4" />
    <rect x="1" y="1" width="438" height="278" rx="18" fill="url(#hale-warm)" />
    <rect x="1" y="1" width="438" height="278" rx="18" fill="url(#hale-cool)" />
    <g :filter="`url(#hale-${uid}-shadow)`">
      <rect x="110" y="90" width="220" height="100" rx="8" :fill="`url(#hale-${uid}-plate)`" stroke="#7089ad" stroke-width="1.8" />
      <path d="M 122 98 H 318" stroke="#dbe8ff" stroke-width="1.4" stroke-linecap="round" opacity="0.32" />
      <g :fill="`url(#hale-${uid}-metal)`" stroke="#f3b24b" stroke-width="0.8">
        <rect x="94" y="126" width="16" height="28" rx="3" />
        <rect x="330" y="126" width="16" height="28" rx="3" />
        <rect x="200" y="74" width="28" height="16" rx="3" />
        <rect x="200" y="190" width="28" height="16" rx="3" />
      </g>
    </g>
    <g stroke="#0a1020" stroke-width="1" opacity="0.45">
      <line x1="130" y1="90" x2="130" y2="190" />
      <line x1="165" y1="90" x2="165" y2="190" />
      <line x1="275" y1="90" x2="275" y2="190" />
      <line x1="310" y1="90" x2="310" y2="190" />
    </g>
    <g :filter="`url(#hale-${uid}-gold)`">
      <g stroke="#aebbd3" stroke-width="3.4" stroke-linecap="round">
        <line x1="214" y1="74" x2="214" y2="46" />
        <line x1="214" y1="206" x2="214" y2="234" />
      </g>
      <g fill="#c9d6ea">
        <circle cx="214" cy="42" r="3.2" />
        <circle cx="214" cy="238" r="3.2" />
      </g>
    </g>
    <g :filter="`url(#hale-${uid}-blue)`">
      <line x1="30" y1="140" x2="94" y2="140" stroke="#d6e6ff" stroke-width="3.6" stroke-linecap="round" />
      <line x1="346" y1="140" x2="410" y2="140" stroke="#d6e6ff" stroke-width="3.6" stroke-linecap="round" />
      <circle cx="214" cy="140" r="34" fill="url(#hale-cool)" opacity="0.3" />
      <CourseArrow :from="{ x: 20, y: 140 }" :to="{ x: 86, y: 140 }" stroke="#60a5fa" :stroke-width="2.4" :head-size="10" />
    </g>
    <text x="40" y="128" font-size="13" font-family="KaTeX_Math" font-style="italic" fill="#60a5fa">I</text>
    <text x="86" y="120" font-size="13" font-family="KaTeX_Math" font-style="italic" fill="#dbe5f5" text-anchor="end">E</text>
    <text x="354" y="120" font-size="13" font-family="KaTeX_Math" font-style="italic" fill="#dbe5f5">F</text>
    <text x="236" y="70" font-size="13" font-family="KaTeX_Math" font-style="italic" fill="#dbe5f5">M</text>
    <text x="236" y="252" font-size="13" font-family="KaTeX_Math" font-style="italic" fill="#dbe5f5">N</text>
    <g :filter="`url(#hale-${uid}-gold)`">
      <CourseArrow :from="{ x: 58, y: 38 }" :to="{ x: 108, y: 82 }" stroke="#f3b24b" :stroke-width="2.2" :head-size="9" />
      <CourseArrow :from="{ x: 300, y: 140 }" :to="{ x: 300, y: 96 }" stroke="#f3b24b" :stroke-width="1.6" :head-size="6" />
      <CourseArrow :from="{ x: 300, y: 140 }" :to="{ x: 300, y: 184 }" stroke="#f3b24b" :stroke-width="1.6" :head-size="6" />
    </g>
    <text x="44" y="34" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="#f3b24b">B</text>
    <text x="278" y="144" font-size="12" font-family="KaTeX_Math" font-style="italic" fill="#f3b24b" text-anchor="end">
      U<tspan dy="3" font-size="8">H</tspan>
    </text>
    <text x="220" y="28" font-size="10" fill="#9aa9c4" text-anchor="middle" font-family="KaTeX_Main">半导体薄片（如砷化铟）</text>
  </svg>
</template>
