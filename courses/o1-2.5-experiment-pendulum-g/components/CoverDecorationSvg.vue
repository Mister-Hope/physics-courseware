<script setup lang="ts">
// 封面装饰：单摆（悬点、摆线、摆球、摆动圆弧与摆角），右下角半透明
import { useId } from "vue";

const uid = useId();
</script>

<template>
  <svg viewBox="0 0 340 200" width="330" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient :id="`cd25-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="0.92" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`cd25-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.26" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="98" y="18" width="144" height="8" rx="4" fill="var(--c-text-dim)" opacity="0.45" />
    <circle cx="170" cy="26" r="3.4" fill="var(--c-text-dim)" opacity="0.9" />
    <path d="M 104.3 131.2 A 124 124 0 0 0 235.7 131.2" fill="none" stroke="var(--c-accent)" stroke-width="1.5" stroke-dasharray="4 7" opacity="0.5" />
    <circle cx="104.3" cy="131.2" r="7" fill="var(--c-accent)" opacity="0.28" />
    <line x1="170" y1="26" x2="170" y2="172" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.35" />
    <path d="M 170 66 A 40 40 0 0 0 191.2 59.9" fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.7" />
    <text x="196" y="56" font-family="KaTeX_Math" font-style="italic" font-size="13" fill="var(--c-text-dim)" opacity="0.8">θ</text>
    <line x1="170" y1="26" x2="235.7" y2="131.2" stroke="var(--c-text-dim)" stroke-width="1.4" opacity="0.85" />
    <circle cx="235.7" cy="131.2" r="34" :fill="`url(#cd25-${uid}-glow)`" />
    <circle cx="235.7" cy="131.2" r="15" :fill="`url(#cd25-${uid}-ball)`" stroke="#fde68a" stroke-width="1.2" opacity="0.95" />
    <ellipse cx="230" cy="126" rx="4.2" ry="2.4" transform="rotate(-24 235.7 131.2)" fill="#fff" opacity="0.5" />
  </svg>
</template>
