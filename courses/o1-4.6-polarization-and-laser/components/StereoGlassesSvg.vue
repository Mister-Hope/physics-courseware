<!-- 第 2 页：3D 眼镜的两块镜片是透振方向互相垂直的偏振片；点击后显示两镜片的透振方向 -->
<template>
  <svg viewBox="0 0 840 292" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="pz-glass-left" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.30" />
        <stop offset="55%" stop-color="#2dd4bf" stop-opacity="0.11" />
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.30" />
      </linearGradient>
      <linearGradient id="pz-glass-right" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.30" />
        <stop offset="55%" stop-color="#e2a846" stop-opacity="0.11" />
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.30" />
      </linearGradient>
      <linearGradient id="pz-frame" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="50%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="pz-stereo-glare" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.2" />
        <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.04" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="pz-stereo-left-light" cx="26%" cy="20%" r="85%">
        <stop offset="0" stop-color="#5eead4" stop-opacity="0.25" />
        <stop offset="0.58" stop-color="#2dd4bf" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-stereo-right-light" cx="26%" cy="20%" r="85%">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.25" />
        <stop offset="0.58" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter id="pz-stereo-bloom" x="-20%" y="-30%" width="140%" height="160%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <clipPath id="pz-stereo-clip-left">
        <rect x="158" y="68" width="244" height="154" rx="42" />
      </clipPath>
      <clipPath id="pz-stereo-clip-right">
        <rect x="438" y="68" width="244" height="154" rx="42" />
      </clipPath>
    </defs>
    <ellipse cx="420" cy="147" rx="310" ry="112" fill="var(--c-accent-2)" opacity="0.06" />
    <path d="M 146 103 Q 104 88 78 108" fill="none" stroke="url(#pz-frame)" stroke-width="10" stroke-linecap="round" />
    <path d="M 694 103 Q 736 88 762 108" fill="none" stroke="url(#pz-frame)" stroke-width="10" stroke-linecap="round" />
    <rect x="158" y="68" width="244" height="154" rx="42" fill="url(#pz-glass-left)" stroke="url(#pz-frame)" stroke-width="10" />
    <rect x="438" y="68" width="244" height="154" rx="42" fill="url(#pz-glass-right)" stroke="url(#pz-frame)" stroke-width="10" />
    <path d="M 402 112 Q 420 88 438 112" fill="none" stroke="url(#pz-frame)" stroke-width="10" stroke-linecap="round" />
    <g clip-path="url(#pz-stereo-clip-left)" pointer-events="none">
      <rect x="158" y="68" width="244" height="154" fill="url(#pz-stereo-left-light)" />
      <path d="M 158 132 L 402 78 L 402 68 L 158 68 Z" fill="url(#pz-stereo-glare)" opacity="0.6" />
      <path d="M 182 196 Q 272 226 380 181" fill="none" stroke="#5eead4" stroke-width="2" opacity="0.18" />
    </g>
    <g clip-path="url(#pz-stereo-clip-right)" pointer-events="none">
      <rect x="438" y="68" width="244" height="154" fill="url(#pz-stereo-right-light)" />
      <path d="M 438 132 L 682 78 L 682 68 L 438 68 Z" fill="url(#pz-stereo-glare)" opacity="0.6" />
      <path d="M 462 196 Q 552 226 660 181" fill="none" stroke="#fbbf24" stroke-width="2" opacity="0.16" />
    </g>
    <path d="M 186 94 Q 226 80 290 82" fill="none" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" opacity="0.28" />
    <path d="M 466 94 Q 506 80 570 82" fill="none" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" opacity="0.28" />
    <rect x="158" y="68" width="244" height="154" rx="42" fill="none" stroke="#f8fafc" stroke-width="1.3" opacity="0.17" />
    <rect x="438" y="68" width="244" height="154" rx="42" fill="none" stroke="#f8fafc" stroke-width="1.3" opacity="0.17" />
    <g v-if="reveal">
      <g filter="url(#pz-stereo-bloom)" opacity="0.55">
        <CourseArrow :from="{ x: 280, y: 145 }" :to="{ x: 280, y: 88 }" stroke="var(--c-physics)" :stroke-width="3.2" />
        <CourseArrow :from="{ x: 280, y: 145 }" :to="{ x: 280, y: 202 }" stroke="var(--c-physics)" :stroke-width="3.2" />
        <CourseArrow :from="{ x: 560, y: 145 }" :to="{ x: 467, y: 145 }" stroke="var(--c-accent)" :stroke-width="3.2" />
        <CourseArrow :from="{ x: 560, y: 145 }" :to="{ x: 653, y: 145 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      </g>
      <CourseArrow :from="{ x: 280, y: 145 }" :to="{ x: 280, y: 88 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 280, y: 145 }" :to="{ x: 280, y: 202 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 560, y: 145 }" :to="{ x: 467, y: 145 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 560, y: 145 }" :to="{ x: 653, y: 145 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <circle cx="280" cy="145" r="5" fill="var(--c-physics)" />
      <circle cx="560" cy="145" r="5" fill="var(--c-accent)" />
      <text x="280" y="258" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" fill="var(--c-physics)">左镜片：透振方向竖直</text>
      <text x="560" y="258" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" fill="var(--c-accent)">右镜片：透振方向水平</text>
    </g>
    <template v-else>
      <text x="280" y="260" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" fill="var(--c-text-dim)">左镜片</text>
      <text x="560" y="260" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" fill="var(--c-text-dim)">右镜片</text>
    </template>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ reveal?: boolean }>();
</script>
