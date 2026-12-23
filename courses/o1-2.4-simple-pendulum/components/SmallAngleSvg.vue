<script setup lang="ts">
import { useId } from "vue";

const uid = useId();
</script>

<template>
  <!-- 第 5 页：摆角 θ 很小时，弧长 x 近似等于弦长，sinθ ≈ θ ≈ x/l -->
  <svg viewBox="0 0 400 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小角度近似示意图">
    <defs>
      <radialGradient :id="`sa24-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`sa24-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path
      d="M70 30 H330 M78 30 L70 22 M98 30 L90 22 M118 30 L110 22 M138 30 L130 22 M158 30 L150 22 M178 30 L170 22 M198 30 L190 22 M218 30 L210 22 M238 30 L230 22 M258 30 L250 22 M278 30 L270 22 M298 30 L290 22 M318 30 L310 22"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity=".4"
    />
    <line x1="70" y1="30" x2="330" y2="30" stroke="var(--c-text-dim)" stroke-width="3" stroke-linecap="round" />
    <circle cx="200" cy="30" r="5" fill="var(--c-text-dim)" />
    <line x1="200" y1="30" x2="200" y2="262" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 7" stroke-opacity=".5" />
    <line x1="200" y1="30" x2="286.9" y2="245.1" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="286.9" cy="245.1" r="36" :fill="`url(#sa24-${uid}-glow)`" />
    <circle cx="286.9" cy="245.1" r="13" :fill="`url(#sa24-${uid}-ball)`" stroke="#fde68a" stroke-width="2" />
    <ellipse cx="281" cy="239.5" rx="4" ry="2.4" transform="rotate(-24 286.9 245.1)" fill="#fff" opacity="0.5" />
    <circle cx="200" cy="262" r="4" fill="var(--c-text-dim)" />
    <path d="M200 262 A232 232 0 0 1 286.9 245.1" fill="none" stroke="var(--c-accent)" stroke-width="6" stroke-opacity=".4" stroke-linecap="round" />
    <line x1="200" y1="262" x2="286.9" y2="245.1" stroke="var(--c-accent-2)" stroke-width="2" stroke-dasharray="6 5" />
    <text x="243" y="286" font-size="21" fill="var(--c-accent-2)" text-anchor="middle" font-family="KaTeX_Math" font-style="italic">x</text>
    <text x="232" y="140" font-size="21" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">l</text>
    <path d="M200 74 A44 44 0 0 1 216.5 70.8" fill="none" stroke="var(--c-accent)" stroke-width="1.8" />
    <text x="222" y="96" font-size="21" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">θ</text>
    <text x="178" y="290" font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">O</text>
    <text x="300" y="240" font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">P</text>
  </svg>
</template>
