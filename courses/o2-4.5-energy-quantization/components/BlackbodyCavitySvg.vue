<script setup lang="ts">
import { useId } from "vue";

// 第 3 页黑体模型：电磁波从小孔射入空腔，在腔内多次反射、被内壁吸收；空腔（而不是孔本身）可看作理想黑体模型。
const uid = useId();
</script>

<template>
  <svg viewBox="0 0 620 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黑体模型：电磁波从小孔射入空腔，在腔内多次反射并被吸收">
    <defs>
      <linearGradient :id="`bb-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#182746" />
        <stop offset="0.52" stop-color="#101a32" />
        <stop offset="1" stop-color="#080d1b" />
      </linearGradient>
      <radialGradient :id="`bb-${uid}-warm`" cx="0.15" cy="0.25" r="0.9">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.16" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`bb-${uid}-cavity`" cx="0.55" cy="0.48" r="0.7">
        <stop offset="0" stop-color="#16223e" />
        <stop offset="0.58" stop-color="#0b1224" />
        <stop offset="1" stop-color="#050812" />
      </radialGradient>
      <linearGradient :id="`bb-${uid}-wall`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#93a4c4" />
        <stop offset="0.45" stop-color="#546684" />
        <stop offset="1" stop-color="#2a3650" />
      </linearGradient>
      <linearGradient :id="`bb-${uid}-ray`" gradientUnits="userSpaceOnUse" x1="590" y1="160" x2="126" y2="130">
        <stop offset="0" stop-color="#ffe2a0" />
        <stop offset="0.38" stop-color="#f3b24b" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#c77a2e" />
      </linearGradient>
      <radialGradient :id="`bb-${uid}-hot`">
        <stop offset="0" stop-color="#ffd58a" stop-opacity="0.85" />
        <stop offset="0.45" stop-color="#e2a846" stop-opacity="0.32" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="`bb-${uid}-gold`" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`bb-${uid}-shadow`" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#02040a" flood-opacity="0.55" />
      </filter>
    </defs>
    <rect x="1" y="1" width="618" height="328" rx="20" fill="url(#bb-bg)" stroke="#2a3a5a" stroke-width="1.4" />
    <rect x="1" y="1" width="618" height="328" rx="20" fill="url(#bb-warm)" />
    <g :filter="`url(#bb-${uid}-shadow)`">
      <rect x="42" y="46" width="360" height="240" rx="24" fill="url(#bb-cavity)" stroke="#31425f" stroke-width="2" />
      <path
        d="M 402 46 H 66 Q 42 46 42 70 V 262 Q 42 286 66 286 H 402 M 402 46 V 126 M 402 194 V 286"
        fill="none"
        stroke="url(#bb-wall)"
        stroke-width="6"
        stroke-linecap="round"
        opacity="0.96"
      />
    </g>
    <path d="M 74 72 H 372" stroke="#99adcf" stroke-width="1.2" stroke-linecap="round" opacity="0.22" />
    <text x="70" y="82" font-size="22" fill="#aebbd3" font-family="KaTeX_Main">空腔</text>
    <circle cx="306" cy="90" r="30" fill="url(#bb-hot)" />
    <circle cx="206" cy="242" r="34" fill="url(#bb-hot)" />
    <circle cx="126" cy="130" r="28" fill="url(#bb-hot)" />
    <circle cx="170" cy="224" r="22" fill="url(#bb-hot)" opacity="0.7" />
    <g fill="none" stroke-linecap="round" :filter="`url(#bb-${uid}-gold)`">
      <polyline points="540,160 402,160 306,90 206,242 126,130 170,224" stroke="#e2a846" stroke-width="8" opacity="0.22" />
      <polyline points="540,160 402,160 306,90 206,242 126,130 170,224" :stroke="`url(#bb-${uid}-ray)`" stroke-width="3.2" />
      <polyline points="306,90 206,242 126,130 170,224" stroke="#ffd58a" stroke-width="1.4" opacity="0.8" />
    </g>
    <g fill="#ffe2a0" :filter="`url(#bb-${uid}-gold)`">
      <circle cx="306" cy="90" r="4.2" />
      <circle cx="206" cy="242" r="4.2" />
      <circle cx="126" cy="130" r="4.2" />
      <circle cx="170" cy="224" r="3.2" />
    </g>
    <g :filter="`url(#bb-${uid}-gold)`">
      <CourseArrow :from="{ x: 590, y: 160 }" :to="{ x: 424, y: 160 }" stroke="#f3b24b" stroke-width="3.4" />
    </g>
    <circle cx="411" cy="160" r="16" fill="url(#bb-hot)" opacity="0.55" />
    <text x="470" y="130" font-size="22" fill="#eef3ff" font-family="KaTeX_Main">入射电磁波</text>
    <text x="470" y="198" font-size="22" fill="#f3b24b" font-family="KaTeX_Main">小孔</text>
    <text x="280" y="307" font-size="20" text-anchor="middle" fill="#9aa9c4" font-family="KaTeX_Main">内壁反复吸收</text>
  </svg>
</template>
