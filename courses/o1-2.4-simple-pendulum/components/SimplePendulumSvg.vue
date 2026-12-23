<script setup lang="ts">
import { useId } from "vue";

const uid = useId();
</script>

<template>
  <!-- 第 3 页：单摆模型——悬点、摆线、摆球、摆长 l 与摆角 θ -->
  <svg viewBox="0 0 380 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="单摆模型示意图">
    <defs>
      <radialGradient :id="`sp24-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`sp24-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path
      d="M62 30 H318 M70 30 L62 22 M90 30 L82 22 M110 30 L102 22 M130 30 L122 22 M150 30 L142 22 M170 30 L162 22 M190 30 L182 22 M210 30 L202 22 M230 30 L222 22 M250 30 L242 22 M270 30 L262 22 M290 30 L282 22 M310 30 L302 22"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity=".4"
    />
    <line x1="62" y1="30" x2="318" y2="30" stroke="var(--c-text-dim)" stroke-width="3" stroke-linecap="round" />
    <circle cx="190" cy="30" r="5" fill="var(--c-text-dim)" />
    <line x1="190" y1="30" x2="190" y2="266" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 7" stroke-opacity=".5" />
    <line x1="190" y1="30" x2="259" y2="255.7" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="259" cy="255.7" r="40" :fill="`url(#sp24-${uid}-glow)`" />
    <circle cx="259" cy="255.7" r="16" :fill="`url(#sp24-${uid}-ball)`" stroke="#fde68a" stroke-width="2" />
    <ellipse cx="252" cy="249" rx="4.8" ry="2.8" transform="rotate(-24 259 255.7)" fill="#fff" opacity="0.5" />
    <circle cx="190" cy="266" r="4" fill="var(--c-text-dim)" />
    <path d="M190 266 A236 236 0 0 1 259 255.7" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 6" stroke-opacity=".55" />
    <path d="M190 64 A34 34 0 0 1 200 62.5" fill="none" stroke="var(--c-accent)" stroke-width="1.8" />
    <text x="208" y="84" font-size="21" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">θ</text>
    <text x="232" y="150" font-size="21" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">l</text>
    <text x="279" y="264" font-size="20" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">m</text>
    <text x="164" y="290" font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">O</text>
  </svg>
</template>
