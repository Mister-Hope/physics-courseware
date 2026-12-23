<script setup lang="ts">
import { useId } from 'vue';

// 同一组件在两页封面各渲染一次；渐变 id 必须按实例区分，否则第二页会引用到隐藏页的 defs
const uid = `cd-${useId().replaceAll(/[^a-zA-Z0-9_-]/gu, '')}`;
</script>

<template>
  <!-- 第 1 页封面右下角装饰：力与运动由一座拱桥连通，桥顶是二者共同的中间站——加速度 a -->
  <svg viewBox="0 0 240 160" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient :id="`${uid}-bridge`" x1="24" y1="126" x2="216" y2="126" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.42" stop-color="var(--c-accent)" />
        <stop offset="0.58" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="var(--c-velocity-light)" />
      </linearGradient>
      <radialGradient :id="`${uid}-node-gold`" cx="0.34" cy="0.3" r="0.82">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.42" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent-glow)" />
      </radialGradient>
      <radialGradient :id="`${uid}-node-blue`" cx="0.34" cy="0.3" r="0.82">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.42" stop-color="var(--c-velocity-light)" />
        <stop offset="1" stop-color="var(--c-accent-2)" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo-a`" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.36" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo-b`" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.34" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="24" y1="126" x2="216" y2="126" :stroke="`url(#${uid}-bridge)`" stroke-width="1.4" stroke-dasharray="6 6" opacity="0.4" />
    <path
      d="M 24 126 C 64 126 74 34 120 34 C 166 34 176 126 216 126"
      fill="none"
      :stroke="`url(#${uid}-bridge)`"
      stroke-width="8"
      stroke-linecap="round"
      opacity="0.12"
    />
    <path
      d="M 24 126 C 64 126 74 34 120 34 C 166 34 176 126 216 126"
      fill="none"
      :stroke="`url(#${uid}-bridge)`"
      stroke-width="2.6"
      stroke-linecap="round"
      opacity="0.92"
    />
    <circle cx="24" cy="126" r="15" :fill="`url(#${uid}-halo-a)`" />
    <circle cx="120" cy="34" r="25" :fill="`url(#${uid}-halo-a)`" />
    <circle cx="216" cy="126" r="17" :fill="`url(#${uid}-halo-b)`" />
    <circle cx="24" cy="126" r="5.2" :fill="`url(#${uid}-node-gold)`" stroke="var(--c-accent-light)" stroke-width="1.2" />
    <circle cx="120" cy="34" r="9" fill="none" stroke="var(--c-accent)" stroke-opacity="0.4" stroke-width="1.3" />
    <circle cx="120" cy="34" r="7" :fill="`url(#${uid}-node-gold)`" stroke="var(--c-accent-light)" stroke-width="1.4" />
    <circle cx="216" cy="126" r="5.2" :fill="`url(#${uid}-node-blue)`" stroke="var(--c-velocity-light)" stroke-width="1.2" />
    <text x="24" y="150" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-accent-light)">F</text>
    <text x="120" y="21" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-accent-light)">a</text>
    <text x="216" y="150" text-anchor="middle" font-size="15" fill="var(--c-velocity-light)">运动</text>
  </svg>
</template>
