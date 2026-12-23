<!-- 4.2 第 2 页：水中气泡为什么明亮；点击后叠加光在水与空气界面上的全反射光路 -->
<template>
  <svg viewBox="0 0 520 370" width="520" height="370" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bubble-water-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0c4a6e" stop-opacity="0.55" />
        <stop offset="1" stop-color="#082f49" stop-opacity="0.82" />
      </linearGradient>
      <radialGradient id="bubble-air-fill" cx="40%" cy="32%" r="72%">
        <stop offset="0" stop-color="#e0f2fe" stop-opacity="0.34" />
        <stop offset="0.55" stop-color="#7dd3fc" stop-opacity="0.12" />
        <stop offset="1" stop-color="#0ea5e9" stop-opacity="0.10" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="520" height="370" rx="20" fill="url(#bubble-water-bg)" />
    <circle cx="420" cy="88" r="10" fill="#7dd3fc" opacity="0.15" />
    <circle cx="454" cy="62" r="5" fill="#7dd3fc" opacity="0.2" />
    <circle cx="72" cy="310" r="7" fill="#7dd3fc" opacity="0.14" />
    <text x="22" y="38" fill="var(--c-text-dim)" font-size="26">水</text>
    <circle cx="280" cy="160" r="95" fill="url(#bubble-air-fill)" stroke="#7dd3fc" stroke-width="3" />
    <path d="M 214 174 A 74 74 0 0 1 305 98" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round" opacity="0.42" />
    <path d="M 346 208 A 74 74 0 0 1 322 234" fill="none" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" opacity="0.28" />
    <text x="280" y="166" fill="#cbd5e1" font-size="24" text-anchor="middle">空气</text>
    <g v-if="showRays">
      <line x1="76.5" y1="177.6" x2="212.8" y2="227.2" stroke="#e2a846" stroke-width="11" stroke-linecap="round" opacity="0.12" />
      <line x1="212.8" y1="227.2" x2="255.6" y2="344.6" stroke="#60a5fa" stroke-width="11" stroke-linecap="round" opacity="0.14" />
      <line x1="163.3" y1="276.7" x2="244.6" y2="195.4" stroke="var(--c-text-dim)" stroke-width="2.2" stroke-dasharray="7 7" opacity="0.9" />
      <path d="M 195.1 244.9 A 25 25 0 0 1 189.3 218.7" fill="none" stroke="var(--c-accent)" stroke-width="2.4" />
      <text x="157" y="246" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="27" text-anchor="middle">
        θ<tspan font-size="17" dy="5">1</tspan>
      </text>
      <CourseArrow :from="{ x: 76.5, y: 177.6 }" :to="{ x: 212.8, y: 227.2 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 212.8, y: 227.2 }" :to="{ x: 255.6, y: 344.6 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <text x="24" y="160" fill="var(--c-accent)" font-size="24">入射光</text>
      <text x="265" y="323" fill="var(--c-physics)" font-size="24">反射光</text>
      <circle cx="212.8" cy="227.2" r="12" fill="#f8fafc" opacity="0.1" />
      <circle cx="212.8" cy="227.2" r="4.5" fill="#e2e8f0" stroke="#ffffff" stroke-width="1" />
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ showRays?: boolean }>();
</script>
