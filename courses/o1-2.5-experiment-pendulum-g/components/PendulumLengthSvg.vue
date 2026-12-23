<!-- 第 4 页：摆长 = 悬点到球心的距离；右侧放大球，标出直径 d 与半径 r -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId();
</script>

<template>
  <svg viewBox="0 0 560 360" role="img" aria-label="摆长的测量：悬点到球心的距离">
    <defs>
      <radialGradient :id="`pl25-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`pl25-${uid}-big`" cx="36%" cy="28%" r="82%">
        <stop offset="0" stop-color="#fff3c4" />
        <stop offset="0.28" stop-color="#f2b74a" />
        <stop offset="0.7" stop-color="#c7862b" />
        <stop offset="1" stop-color="#79490f" />
      </radialGradient>
      <radialGradient :id="`pl25-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.28" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 天花板与悬点 -->
    <rect x="110" y="14" width="120" height="12" rx="4" fill="#64748b" stroke="#cbd5e1" stroke-width="1.4" />
    <line x1="114" y1="17" x2="226" y2="17" stroke="#fff" stroke-width="1.8" opacity="0.38" />
    <circle cx="170" cy="30" r="6" fill="#475569" stroke="#cbd5e1" stroke-width="2" />
    <circle cx="168.5" cy="28.5" r="1.5" fill="#fff" opacity="0.7" />
    <text x="240" y="26" font-size="20" fill="#cbd5e1">悬点</text>
    <!-- 摆线与摆球 -->
    <line x1="170" y1="30" x2="170" y2="240" stroke="#cbd5e1" stroke-width="2.2" />
    <line x1="168.6" y1="32" x2="168.6" y2="238" stroke="#fff" stroke-width="0.8" opacity="0.45" />
    <ellipse cx="172" cy="287" rx="24" ry="5" fill="#000" opacity="0.35" />
    <circle cx="170" cy="262" r="44" :fill="`url(#pl25-${uid}-glow)`" />
    <circle cx="170" cy="262" r="22" :fill="`url(#pl25-${uid}-ball)`" stroke="#fde68a" stroke-width="1.8" />
    <ellipse cx="162" cy="253" rx="7" ry="4" transform="rotate(-28 162 253)" fill="#fff" opacity="0.5" />
    <circle cx="170" cy="262" r="3.4" fill="var(--c-bg)" />
    <text x="200" y="268" font-size="20" fill="var(--c-text-dim)">球心</text>
    <!-- 摆长 l 的尺寸线 -->
    <line x1="90" y1="30" x2="90" y2="262" stroke="var(--c-accent)" stroke-width="2" />
    <path d="M 90 30 L 84 46 L 96 46 Z" fill="var(--c-accent)" />
    <path d="M 90 262 L 84 246 L 96 246 Z" fill="var(--c-accent)" />
    <line x1="90" y1="30" x2="170" y2="30" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.5" />
    <line x1="90" y1="262" x2="148" y2="262" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.5" />
    <text x="62" y="158" font-family="KaTeX_Math" font-style="italic" font-size="26" fill="var(--c-accent)">l</text>
    <!-- 右侧放大的小球：直径 d、半径 r -->
    <circle cx="430" cy="180" r="96" :fill="`url(#pl25-${uid}-glow)`" />
    <circle cx="430" cy="180" r="76" :fill="`url(#pl25-${uid}-big)`" />
    <circle cx="430" cy="180" r="76" fill="none" stroke="#fde68a" stroke-width="2" opacity="0.9" />
    <ellipse cx="406" cy="148" rx="19" ry="10" transform="rotate(-28 406 148)" fill="#fff" opacity="0.28" />
    <circle cx="430" cy="180" r="4.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4" />
    <line x1="354" y1="180" x2="506" y2="180" stroke="var(--c-accent-2)" stroke-width="1.8" stroke-dasharray="6 5" />
    <text x="430" y="160" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent-2)" text-anchor="middle">d</text>
    <line x1="430" y1="180" x2="484" y2="126" stroke="var(--c-accent-2)" stroke-width="2" />
    <text x="494" y="120" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-accent-2)">r</text>
    <text x="430" y="306" font-size="20" fill="var(--c-text-dim)" text-anchor="middle">小球放大</text>
  </svg>
</template>
