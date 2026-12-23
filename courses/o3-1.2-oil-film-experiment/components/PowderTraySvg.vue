<!-- 第 7 页：浅盘水面撒爽身粉，滴入一滴溶液后油酸向外推开粉末形成油膜。 -->
<script setup lang="ts">
import { computed } from "vue";

const FILM_X = 260;
const FILM_Y = 160;
const FILM_R = 78;

const dots = computed(() => {
  const out: { x: number; y: number }[] = [];
  for (let row = 0; row < 11; row += 1) {
    for (let col = 0; col < 19; col += 1) {
      const x = 66 + col * 22 + (row % 2) * 11;
      const y = 66 + row * 20;
      const dx = x - FILM_X;
      const dy = y - FILM_Y;
      if (dx * dx + dy * dy < FILM_R * FILM_R) continue;
      out.push({ x, y });
    }
  }
  return out;
});
</script>

<template>
  <svg viewBox="0 0 520 320" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="pt-water" cx="50%" cy="48%" r="62%">
        <stop offset="0%" stop-color="#1e4e8a" />
        <stop offset="55%" stop-color="#0f3358" />
        <stop offset="100%" stop-color="#09203c" />
      </radialGradient>
      <radialGradient id="pt-film" cx="40%" cy="36%" r="68%">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.5" />
        <stop offset="48%" stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.1" />
      </radialGradient>
      <linearGradient id="pt-drop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="100%" stop-color="#d18a1e" />
      </linearGradient>
      <clipPath id="pt-tray"><rect x="42" y="48" width="436" height="228" rx="10" /></clipPath>
    </defs>
    <rect x="36" y="42" width="448" height="240" rx="14" fill="#0b1b30" stroke="var(--c-neutral-300)" stroke-opacity="0.75" stroke-width="2.4" />
    <rect x="42" y="48" width="436" height="228" rx="10" fill="url(#pt-water)" stroke="var(--c-neutral-300)" stroke-opacity="0.28" stroke-width="1" />
    <g clip-path="url(#pt-tray)">
      <!-- 水面反光 -->
      <path d="M62 78 Q 118 66 176 78 M60 100 Q 100 91 140 100" stroke="#93c5fd" stroke-opacity="0.2" stroke-width="1.6" fill="none" />
      <g fill="#e2e8f0">
        <circle v-for="(dot, index) in dots" :key="index" :cx="dot.x" :cy="dot.y" :r="1.2 + (index % 3) * 0.45" fill-opacity="0.5" />
      </g>
      <!-- 油膜与涟漪 -->
      <circle :cx="FILM_X" :cy="FILM_Y" :r="FILM_R + 14" stroke="var(--c-accent)" stroke-opacity="0.3" stroke-width="1.4" stroke-dasharray="5 7" fill="none" />
      <circle :cx="FILM_X" :cy="FILM_Y" :r="FILM_R" fill="url(#pt-film)" stroke="var(--c-accent)" stroke-width="2" />
      <circle :cx="FILM_X" :cy="FILM_Y" :r="FILM_R" stroke="var(--c-accent-light)" stroke-width="1.4" fill="none" opacity="0.55">
        <animate attributeName="r" values="78;114" dur="3.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0" dur="3.4s" repeatCount="indefinite" />
      </circle>
      <path d="M204 120 A 72 72 0 0 1 260 94" stroke="#ffffff" stroke-opacity="0.22" stroke-width="3" stroke-linecap="round" fill="none" />
      <!-- 油膜分子颗粒 -->
      <g fill="#fde68a" opacity="0.85">
        <circle cx="238" cy="130" r="3" />
        <circle cx="276" cy="118" r="2.6" />
        <circle cx="300" cy="150" r="3" />
        <circle cx="286" cy="184" r="2.8" />
        <circle cx="242" cy="198" r="3" />
        <circle cx="212" cy="170" r="2.6" />
        <circle cx="228" cy="154" r="2.4" />
        <circle cx="322" cy="170" r="2.4" />
      </g>
    </g>
    <!-- 滴管与液滴 -->
    <line x1="260" y1="2" x2="260" y2="30" stroke="var(--c-neutral-200)" stroke-width="3" stroke-linecap="round" />
    <path d="M253 30 H267 L264 42 H256 Z" fill="#cbd5e1" />
    <path d="M260 52 C 255 59 252 63 252 67 A 8 8 0 0 0 268 67 C 268 63 265 59 260 52 Z" fill="url(#pt-drop)" />
    <text x="274" y="35" fill="var(--c-text-dim)" font-size="16">滴 1 滴溶液</text>
    <text x="260" y="166" fill="var(--c-accent-light)" font-size="18" text-anchor="middle">油膜</text>
    <text x="36" y="302" fill="var(--c-text-dim)" font-size="16">浅盘</text>
    <text x="112" y="302" fill="var(--c-text-dim)" font-size="16">爽身粉</text>
    <text x="456" y="302" fill="var(--c-text-dim)" font-size="16" text-anchor="end">水</text>
  </svg>
</template>
