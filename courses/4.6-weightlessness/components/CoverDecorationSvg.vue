<script setup lang="ts">
import { useId } from "vue";

const uid = `cd46-${useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;
</script>

<template>
  <!-- 第 1 页封面右下角装饰：力传感器测下蹲时的示数曲线——先变小、后变大、再回到重力大小 -->
  <svg viewBox="0 0 280 170" width="320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <!-- 以 mg 线为中界：高于 mg 的波峰用暖金，低于 mg 的波谷用冷蓝，描边沿纵向渐变自然过渡 -->
      <linearGradient :id="`${uid}-curve`" x1="0" y1="58" x2="0" y2="152" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.22" stop-color="var(--c-accent-light)" />
        <stop offset="0.52" stop-color="color-mix(in srgb, var(--c-accent-light) 62%, var(--c-velocity-light))" />
        <stop offset="0.7" stop-color="var(--c-velocity-light)" />
        <stop offset="1" stop-color="var(--c-velocity)" />
      </linearGradient>
      <radialGradient :id="`${uid}-haloWarm`" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-haloCool`" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.48" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`${uid}-underfill`" x1="0" y1="62" x2="0" y2="152" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.02" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.12" />
      </linearGradient>
    </defs>

    <!-- 曲线与 mg 基准之间的淡填充：增强示数围绕重力上下摆动的体量感 -->
    <path
      d="M 76 108 C 94 108 102 146 120 146 C 138 146 148 62 166 62 C 184 62 192 108 212 108 L 212 108 C 192 108 184 62 166 62 C 148 62 138 146 120 146 C 102 146 94 108 76 108 Z"
      :fill="`url(#${uid}-underfill)`"
      opacity="0.9"
    />
    <line
      x1="22"
      y1="108"
      x2="262"
      y2="108"
      stroke="color-mix(in srgb, var(--c-force) 55%, transparent)"
      stroke-width="1.2"
      stroke-dasharray="2 7"
      stroke-linecap="round"
    />
    <text x="26" y="98" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="color-mix(in srgb, var(--c-force) 88%, transparent)">mg</text>

    <!-- 传感曲线的柔光层 + 清晰主线 -->
    <path
      d="M 26 108 H 76 C 94 108 102 146 120 146 C 138 146 148 62 166 62 C 184 62 192 108 212 108 H 258"
      fill="none"
      :stroke="`url(#${uid}-curve)`"
      stroke-width="9"
      stroke-linecap="round"
      opacity="0.2"
    />
    <path
      d="M 26 108 H 76 C 94 108 102 146 120 146 C 138 146 148 62 166 62 C 184 62 192 108 212 108 H 258"
      fill="none"
      :stroke="`url(#${uid}-curve)`"
      stroke-width="2.8"
      stroke-linecap="round"
    />

    <!-- 关键读数点：波谷（小于 mg）冷蓝光晕、波峰（大于 mg）暖金光晕，基线端点微光 -->
    <circle cx="120" cy="146" r="18" :fill="`url(#${uid}-haloCool)`" />
    <circle cx="166" cy="62" r="20" :fill="`url(#${uid}-haloWarm)`" />
    <circle cx="26" cy="108" r="9" :fill="`url(#${uid}-haloWarm)`" opacity="0.6" />
    <circle cx="258" cy="108" r="9" :fill="`url(#${uid}-haloWarm)`" opacity="0.6" />
    <circle cx="120" cy="146" r="4.4" fill="#dbeafe" stroke="var(--c-velocity)" stroke-width="2" />
    <circle cx="166" cy="62" r="4.6" fill="#fff7d6" stroke="var(--c-accent)" stroke-width="2" />
    <circle cx="26" cy="108" r="2.8" fill="var(--c-accent-light)" />
    <circle cx="258" cy="108" r="2.8" fill="var(--c-accent-light)" />
  </svg>
</template>
