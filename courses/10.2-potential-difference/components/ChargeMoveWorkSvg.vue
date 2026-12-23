<script setup lang="ts">
/** 第 5 页：电荷 q 从 A 点移到 B 点，静电力做功 W_AB 等于 A、B 两点的电势能之差。电势能标注点击后出现。 */
defineProps<{
  /** 显示 A、B 两点的电势能标注 E_pA、E_pB */
  showEnergy?: boolean;
}>();
</script>

<template>
  <svg viewBox="0 0 360 280" width="360" height="280">
    <defs>
      <linearGradient id="cmw-wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.02" />
      </linearGradient>
      <radialGradient id="cmw-charge" cx="0.32" cy="0.28" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.34" stop-color="var(--c-force)" />
        <stop offset="1" stop-color="var(--c-danger)" />
      </radialGradient>
      <radialGradient id="cmw-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-force)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-force)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="cmw-node" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.4" stop-color="var(--c-accent)" stop-opacity="0.35" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="20" y="62" width="320" height="156" rx="12" fill="url(#cmw-wash)" />
    <line x1="20" y1="80" x2="340" y2="80" stroke="var(--c-field)" stroke-width="1.8" opacity="0.4" />
    <line x1="20" y1="140" x2="340" y2="140" stroke="var(--c-field)" stroke-width="1.8" opacity="0.4" />
    <line x1="20" y1="200" x2="340" y2="200" stroke="var(--c-field)" stroke-width="1.8" opacity="0.4" />
    <CourseArrow :from="{ x: 250, y: 80 }" :to="{ x: 312, y: 80 }" stroke="var(--c-field)" stroke-width="1.8" opacity="0.8" />
    <CourseArrow :from="{ x: 250, y: 140 }" :to="{ x: 312, y: 140 }" stroke="var(--c-field)" stroke-width="1.8" opacity="0.8" />
    <CourseArrow :from="{ x: 250, y: 200 }" :to="{ x: 312, y: 200 }" stroke="var(--c-field)" stroke-width="1.8" opacity="0.8" />
    <line x1="88" y1="140" x2="296" y2="140" stroke="var(--c-velocity)" stroke-width="9" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 88, y: 140 }" :to="{ x: 296, y: 140 }" stroke="var(--c-velocity)" stroke-width="2.2" stroke-dasharray="7 5" />
    <circle cx="70" cy="140" r="24" fill="url(#cmw-halo)" />
    <circle cx="70" cy="140" r="13" fill="url(#cmw-charge)" stroke="var(--c-force)" stroke-width="1.4" />
    <ellipse cx="65" cy="134.6" rx="3.8" ry="2.4" fill="var(--c-neutral-50)" opacity="0.55" transform="rotate(-28 65 135)" />
    <text x="70" y="145" text-anchor="middle" fill="var(--c-neutral-50)" font-size="15" font-weight="700">+</text>
    <text x="70" y="172" text-anchor="middle" fill="var(--c-text-dim)" font-size="14" font-style="italic" font-family="KaTeX_Math">A</text>
    <circle cx="312" cy="140" r="15" fill="url(#cmw-node)" />
    <circle cx="312" cy="140" r="5.5" fill="var(--c-neutral-200)" />
    <text x="312" y="172" text-anchor="middle" fill="var(--c-text-dim)" font-size="14" font-style="italic" font-family="KaTeX_Math">B</text>
    <text x="70" y="112" text-anchor="middle" fill="var(--c-text)" font-size="15" font-style="italic" font-family="KaTeX_Math">
      φ
      <tspan font-size="10" dy="3">A</tspan>
    </text>
    <text x="312" y="112" text-anchor="middle" fill="var(--c-text)" font-size="15" font-style="italic" font-family="KaTeX_Math">
      φ
      <tspan font-size="10" dy="3">B</tspan>
    </text>
    <text x="182" y="250" text-anchor="middle" fill="var(--c-velocity)" font-size="13" font-style="italic" font-family="KaTeX_Math">
      W
      <tspan font-size="9" dy="2">AB</tspan>
      <tspan dx="4" font-family="KaTeX_Main" font-style="normal">= ?</tspan>
    </text>
    <g v-if="showEnergy">
      <circle cx="70" cy="214" r="20" fill="url(#cmw-node)" opacity="0.6" />
      <circle cx="312" cy="214" r="20" fill="url(#cmw-node)" opacity="0.6" />
      <text x="70" y="226" text-anchor="middle" fill="var(--c-physics)" font-size="14" font-style="italic" font-family="KaTeX_Math">
        E
        <tspan font-size="10" dy="3">pA</tspan>
      </text>
      <text x="312" y="226" text-anchor="middle" fill="var(--c-physics)" font-size="14" font-style="italic" font-family="KaTeX_Math">
        E
        <tspan font-size="10" dy="3">pB</tspan>
      </text>
    </g>
  </svg>
</template>
