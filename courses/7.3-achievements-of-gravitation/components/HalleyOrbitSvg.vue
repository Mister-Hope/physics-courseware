<script setup lang="ts">
/**
 * 第 7 页示意图：哈雷彗星的椭圆轨道（太阳在一个焦点上）。
 *
 * Step 0：椭圆轨道、焦点上的太阳、正在远去的彗星； step 1：1531、1607、1682 三次记录落在几乎同一条轨道上（远日点、近日点尺度同时给出）； step 2：每次回归都发生在近日点附近——1986 年回归，下次在 2061 年前后。
 */
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 420 210" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="哈雷彗星的椭圆轨道、太阳与历次回归的位置">
    <defs>
      <radialGradient id="hal-bg" cx="0.25" cy="0.49" r="0.78">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="0.42" stop-color="var(--c-accent)" stop-opacity="0.05" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="hal-orbit" gradientUnits="userSpaceOnUse" x1="64" y1="102" x2="365" y2="102">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.38" stop-color="var(--c-accent)" />
        <stop offset="0.78" stop-color="var(--c-accent-2)" stop-opacity="0.8" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.6" />
      </linearGradient>
      <linearGradient id="hal-tail" gradientUnits="userSpaceOnUse" x1="70" y1="85" x2="35" y2="47">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.55" />
        <stop offset="0.35" stop-color="var(--c-accent-2)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </linearGradient>
      <filter id="hal-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" /></filter>
    </defs>
    <rect x="0" y="4" width="420" height="202" rx="22" fill="url(#hal-bg)" />
    <g fill="var(--c-text)" opacity="0.56">
      <circle cx="112" cy="50" r="1.25" />
      <circle cx="148" cy="135" r="1" />
      <circle cx="191" cy="48" r="0.9" />
      <circle cx="250" cy="148" r="1.15" />
      <circle cx="308" cy="64" r="1" />
      <circle cx="330" cy="160" r="0.85" />
      <circle cx="388" cy="142" r="1.1" />
      <circle cx="48" cy="152" r="0.9" />
    </g>
    <ellipse cx="214.6" cy="102" rx="150" ry="62" fill="none" stroke="var(--c-accent)" stroke-width="4" opacity="0.22" filter="url(#hal-glow)" />
    <ellipse cx="214.6" cy="102" rx="150" ry="62" fill="none" stroke="url(#hal-orbit)" stroke-width="1.6" stroke-dasharray="9 6" opacity="0.92" />
    <line x1="64.6" y1="102" x2="364.6" y2="102" stroke="var(--c-neutral-500)" stroke-width="1" stroke-dasharray="2 5" opacity="0.46" />
    <path d="M 69 83 L 35 47 Q 46 48 55 58 Z" fill="url(#hal-tail)" />
    <path d="M 68 87 L 42 65 Q 54 65 64 77 Z" fill="url(#hal-tail)" opacity="0.62" />
    <circle cx="70.4" cy="84.9" r="12" fill="var(--c-ok)" opacity="0.3" filter="url(#hal-glow)" />
    <CelestialSun :x="78" :y="102" :r="9" :show-rays="false" />
    <CelestialPlanet :x="70.4" :y="84.9" :r="8" variant="teal" />
    <text x="4" y="24" font-family="KaTeX_Main" font-size="15" fill="var(--c-ok)">哈雷彗星</text>
    <text x="14" y="132" font-family="KaTeX_Main" font-size="15" fill="var(--c-accent)">太阳</text>
    <CourseArrow :from="{ x: 70.4, y: 84.9 }" :to="{ x: 84.6, y: 66 }" stroke="var(--c-accent)" :stroke-width="2.4" :head-size="10" />
    <g v-if="step >= 1">
      <g fill="none" stroke="var(--c-accent-2)" stroke-width="1.5">
        <circle cx="65.4" cy="95.5" r="3.4" />
        <circle cx="68.4" cy="88.1" r="3.4" />
        <circle cx="73.6" cy="80.8" r="3.4" />
      </g>
      <text x="4" y="195" font-family="KaTeX_Main" font-size="13.5" fill="var(--c-accent-2)">1531 · 1607 · 1682</text>
      <circle cx="364.6" cy="102" r="8" fill="var(--c-accent-2)" opacity="0.28" filter="url(#hal-glow)" />
      <circle cx="364.6" cy="102" r="3.4" fill="var(--c-neutral-300)" stroke="var(--c-text-dim)" stroke-width="1" />
      <g font-family="KaTeX_Main" font-size="15" fill="var(--c-text-dim)">
        <text x="372" y="98">远日点</text>
        <text x="372" y="115" font-size="14" fill="var(--c-accent-2)">35 AU</text>
      </g>
      <g font-family="KaTeX_Main" font-size="15" fill="var(--c-text-dim)">
        <text x="6" y="153">近日点</text>
        <text x="6" y="169" font-size="14" fill="var(--c-accent-2)">0.59 AU</text>
      </g>
      <text x="214.6" y="25" text-anchor="middle" font-size="15" fill="var(--c-accent)" font-family="KaTeX_Main">公转周期约 76 年</text>
    </g>
    <g v-if="step >= 2">
      <circle cx="64.6" cy="102" r="9" fill="var(--c-accent)" opacity="0.42" filter="url(#hal-glow)" />
      <circle cx="64.6" cy="102" r="3.8" fill="var(--c-accent-light)" stroke="var(--c-accent)" stroke-width="1.1" />
      <text x="412" y="195" text-anchor="end" font-size="13.5" fill="var(--c-accent)" font-family="KaTeX_Main">1986 年回归 · 下次约 2061 年</text>
    </g>
  </svg>
</template>
