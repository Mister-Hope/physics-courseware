<!-- 第 4 页：油酸分子的亲水头与疏水尾，以及它在水面上的直立单分子层。 -->
<script setup lang="ts">
const layerX = [322, 372, 422, 472];
const layerChains = [
  "M322 194 L310 180 L322 166 L310 152 L322 138 L310 124 L322 110",
  "M372 194 L360 180 L372 166 L360 152 L372 138 L360 124 L372 110",
  "M422 194 L410 180 L422 166 L410 152 L422 138 L410 124 L422 110",
  "M472 194 L460 180 L472 166 L460 152 L472 138 L460 124 L472 110",
];
</script>

<template>
  <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="om-chain" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#f59e0b" />
        <stop offset="100%" stop-color="#c07a16" />
      </linearGradient>
      <radialGradient id="om-head" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#bfdbfe" />
        <stop offset="55%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#2563eb" />
      </radialGradient>
      <linearGradient id="om-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e40af" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#06192e" />
      </linearGradient>
    </defs>
    <text x="140" y="32" fill="var(--c-text-dim)" font-size="18" text-anchor="middle">
      油酸分子 C<tspan baseline-shift="sub" font-size="13">17</tspan>H<tspan baseline-shift="sub" font-size="13">33</tspan>COOH
    </text>
    <!-- 单个分子：尾部 -->
    <path
      d="M140 214 L118 197 L140 180 L118 163 L140 146 L118 129 L140 112 L124 98"
      stroke="#8a5a12"
      stroke-width="6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M140 214 L118 197 L140 180 L118 163 L140 146 L118 129 L140 112 L124 98"
      stroke="url(#om-chain)"
      stroke-width="3.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <!-- 亲水头 -->
    <circle cx="140" cy="229" r="14" fill="#1e3a8a" opacity="0.55" />
    <circle cx="140" cy="229" r="12.5" fill="url(#om-head)" stroke="#bfdbfe" stroke-opacity="0.5" stroke-width="1.2" />
    <ellipse cx="135" cy="224" rx="4" ry="2.4" fill="#ffffff" opacity="0.5" transform="rotate(-25 135 224)" />
    <text x="158" y="252" fill="var(--c-velocity-light)" font-size="16">亲水（−COOH）</text>
    <text x="20" y="76" fill="var(--c-text-dim)" font-size="15">
      疏水（烃基 C<tspan baseline-shift="sub" font-size="11">17</tspan>H<tspan baseline-shift="sub" font-size="11">33</tspan>—）
    </text>
    <path d="M168 80 L132 118" stroke="var(--c-accent)" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="2 3" />
    <!-- 水与单分子层 -->
    <path d="M290 190 H490 V270 H290 Z" fill="url(#om-water)" />
    <path d="M290 190 Q 330 184 370 190 T 450 190 T 490 190" stroke="#60a5fa" stroke-opacity="0.8" stroke-width="1.6" fill="none" />
    <g stroke="#8a5a12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path v-for="(path, i) in layerChains" :key="`o${i}`" :d="path" />
    </g>
    <g stroke="url(#om-chain)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path v-for="(path, i) in layerChains" :key="`i${i}`" :d="path" />
    </g>
    <g>
      <circle v-for="x in layerX" :key="x" :cx="x" cy="202" r="8" fill="url(#om-head)" stroke="#bfdbfe" stroke-opacity="0.45" stroke-width="1" />
    </g>
    <text x="390" y="88" fill="var(--c-accent-light)" font-size="18" text-anchor="middle">单分子层</text>
    <path d="M305 98 V104 H477 V98" stroke="var(--c-accent)" stroke-opacity="0.5" stroke-width="1.2" fill="none" />
    <text x="390" y="238" fill="var(--c-text-dim)" font-size="17" text-anchor="middle">水</text>
    <path d="M322 250 Q 354 245 386 250 T 450 250" stroke="#60a5fa" stroke-opacity="0.35" stroke-width="1.4" fill="none" />
    <text x="390" y="286" fill="var(--c-text-dim)" font-size="16" text-anchor="middle">亲水头插入水中，疏水尾朝上</text>
  </svg>
</template>
