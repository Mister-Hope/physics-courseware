<script setup lang="ts">
import { useId } from "vue";

// 引课页：祝融号在火星表面巡视，摄像头、天线与避障传感器分别向外发出探测信号。
const uid = useId();
</script>

<template>
  <svg
    viewBox="0 0 520 336"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="祝融号在火星表面巡视：摄像头观察、天线通信、避障传感器感知障碍"
  >
    <defs>
      <linearGradient :id="`rv-${uid}-sky`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#101a38" />
        <stop offset="0.58" stop-color="#121728" />
        <stop offset="0.86" stop-color="#2a1b22" />
        <stop offset="1" stop-color="#1a1217" />
      </linearGradient>
      <radialGradient :id="`rv-${uid}-haze`" cx="0.72" cy="0.22" r="0.68">
        <stop offset="0" stop-color="#f3b24b" stop-opacity="0.19" />
        <stop offset="1" stop-color="#f3b24b" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`rv-${uid}-mars`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9a522c" />
        <stop offset="0.34" stop-color="#6f3822" />
        <stop offset="1" stop-color="#2b1715" />
      </linearGradient>
      <linearGradient :id="`rv-${uid}-body`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#c6d3e7" />
        <stop offset="0.35" stop-color="#8798b3" />
        <stop offset="0.68" stop-color="#526581" />
        <stop offset="1" stop-color="#344258" />
      </linearGradient>
      <linearGradient :id="`rv-${uid}-panel`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8ec5ff" />
        <stop offset="0.26" stop-color="#2f72c4" />
        <stop offset="0.62" stop-color="#133163" />
        <stop offset="1" stop-color="#0a1c3c" />
      </linearGradient>
      <radialGradient :id="`rv-${uid}-rubber`" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#5a6c85" />
        <stop offset="0.5" stop-color="#273246" />
        <stop offset="1" stop-color="#0c1220" />
      </radialGradient>
      <radialGradient :id="`rv-${uid}-gold`" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#ffe2a0" />
        <stop offset="0.48" stop-color="#e2a846" />
        <stop offset="1" stop-color="#85591f" />
      </radialGradient>
      <radialGradient :id="`rv-${uid}-lens`" cx="0.4" cy="0.35" r="0.7">
        <stop offset="0" stop-color="#e0f2ff" />
        <stop offset="0.35" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1b3f74" />
      </radialGradient>
      <filter :id="`rv-${uid}-goldglow`" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`rv-${uid}-blueglow`" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="3.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`rv-${uid}-shadow`" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#050912" flood-opacity="0.7" />
      </filter>
    </defs>
    <rect x="1" y="1" width="518" height="334" rx="20" fill="url(#rv-sky)" stroke="#2a3a5a" stroke-width="1.4" />
    <rect x="1" y="1" width="518" height="334" rx="20" fill="url(#rv-haze)" />
    <g fill="#c6d5ef" opacity="0.7">
      <circle cx="42" cy="42" r="1.5" />
      <circle cx="112" cy="72" r="1" />
      <circle cx="418" cy="46" r="1.5" />
      <circle cx="470" cy="92" r="1" />
      <circle cx="342" cy="30" r="1" />
      <circle cx="498" cy="142" r="1" />
      <circle cx="72" cy="106" r="0.8" />
      <circle cx="384" cy="66" r="0.8" />
    </g>
    <path d="M 0 296 Q 68 252 148 276 T 300 268 T 520 286 L 520 336 H 0 Z" fill="url(#rv-mars)" opacity="0.84" />
    <path d="M 10 290 Q 74 252 138 290" fill="rgba(226,168,70,0.06)" />
    <line x1="10" y1="290" x2="510" y2="290" stroke="#d99a48" stroke-width="2" opacity="0.72" />
    <SurfaceHatch :from="{ x: 10, y: 290 }" :to="{ x: 510, y: 290 }" side="below" color="rgba(226,168,70,0.28)" :thickness="10" :gap="22" />
    <path d="M 60 290 L 72 274 L 84 290 Z" fill="#7b4c35" opacity="0.5" />
    <path d="M 440 290 L 452 276 L 466 290 Z" fill="#7b4c35" opacity="0.46" />
    <ellipse cx="205" cy="292" rx="112" ry="12" fill="#030710" opacity="0.44" />
    <polygon points="185,138 360,90 360,180" fill="rgba(226,168,70,0.08)" />
    <g fill="none" stroke="#f3b24b" stroke-width="1.4" stroke-dasharray="5 6" opacity="0.58">
      <line x1="185" y1="138" x2="360" y2="90" />
      <line x1="185" y1="138" x2="360" y2="180" />
    </g>
    <text x="366" y="98" fill="#f3b24b" font-size="15" font-family="KaTeX_Main">观察</text>
    <g fill="none" stroke="#60a5fa" stroke-linecap="round" :filter="`url(#rv-${uid}-blueglow)`">
      <path d="M 334.7 192.1 A 26 26 0 0 1 334.7 231.9" stroke-width="2.1" opacity="0.95" />
      <path d="M 343.7 181.4 A 40 40 0 0 1 343.7 242.6" stroke-width="1.8" opacity="0.68" />
      <path d="M 352.7 170.6 A 54 54 0 0 1 352.7 253.4" stroke-width="1.5" opacity="0.46" />
    </g>
    <text x="360" y="258" fill="#60a5fa" font-size="15" font-family="KaTeX_Main">感知障碍</text>
    <g :filter="`url(#rv-${uid}-shadow)`">
      <g stroke="#94a3b8" stroke-width="4.6" stroke-linecap="round">
        <line x1="160" y1="238" x2="150" y2="258" />
        <line x1="205" y1="240" x2="205" y2="258" />
        <line x1="250" y1="238" x2="260" y2="258" />
      </g>
      <g :fill="`url(#rv-${uid}-rubber)`" stroke="#99abc4" stroke-width="2.2">
        <circle cx="150" cy="260" r="18" />
        <circle cx="205" cy="260" r="18" />
        <circle cx="260" cy="260" r="18" />
      </g>
      <g fill="none" stroke="#e2a846" stroke-width="1.7">
        <circle cx="150" cy="260" r="7" />
        <circle cx="205" cy="260" r="7" />
        <circle cx="260" cy="260" r="7" />
      </g>
      <g :fill="`url(#rv-${uid}-gold)`">
        <circle cx="150" cy="260" r="2.6" />
        <circle cx="205" cy="260" r="2.6" />
        <circle cx="260" cy="260" r="2.6" />
      </g>
      <rect x="128" y="195" width="172" height="45" rx="10" :fill="`url(#rv-${uid}-body)`" stroke="#e2a846" stroke-width="2.4" />
      <rect x="133" y="199" width="162" height="6" rx="3" fill="#ffe2a0" opacity="0.32" />
      <line x1="175" y1="195" x2="175" y2="152" stroke="#9fb2ca" stroke-width="4.4" stroke-linecap="round" />
      <rect x="161" y="132" width="28" height="20" rx="5" fill="#162338" stroke="#e2a846" stroke-width="1.8" />
      <g :fill="`url(#rv-${uid}-lens)`" :filter="`url(#rv-${uid}-blueglow)`">
        <circle cx="169" cy="142" r="3" />
        <circle cx="181" cy="142" r="3" />
      </g>
      <rect x="120" y="176" width="188" height="16" rx="4" :fill="`url(#rv-${uid}-panel)`" stroke="#60a5fa" stroke-width="1.6" />
      <line x1="124" y1="178.5" x2="304" y2="178.5" stroke="#bfe0ff" stroke-width="1" opacity="0.55" />
      <g stroke="#60a5fa" stroke-width="1" opacity="0.6">
        <line x1="157" y1="178" x2="157" y2="190" />
        <line x1="194" y1="178" x2="194" y2="190" />
        <line x1="231" y1="178" x2="231" y2="190" />
        <line x1="268" y1="178" x2="268" y2="190" />
      </g>
      <path d="M 268 172 Q 285 155 302 172" fill="rgba(96,165,250,0.16)" stroke="#60a5fa" stroke-width="2" />
      <line x1="285" y1="172" x2="285" y2="195" stroke="#9fb2ca" stroke-width="2" />
      <circle cx="285" cy="172" r="2.8" :fill="`url(#rv-${uid}-lens)`" :filter="`url(#rv-${uid}-blueglow)`" />
      <rect x="300" y="205" width="18" height="14" rx="3" fill="#1e293b" stroke="#e2a846" stroke-width="1.5" />
    </g>
    <text x="230" y="320" text-anchor="middle" fill="#aebbd3" font-size="16" font-family="KaTeX_Main">祝融号火星车</text>
  </svg>
</template>
