<template>
  <!-- 第 3 页：正电荷沿电场线从 A 移到 B（a 图），分析标注按 v-click 追加 -->
  <svg viewBox="0 0 470 300" width="470" height="300" font-family="Inter, system-ui, sans-serif">
    <defs>
      <marker id="fw-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--c-force)" />
      </marker>
      <linearGradient id="fw-plate-pos" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent-glow)" stop-opacity="0.75" />
        <stop offset="0.5" stop-color="var(--c-accent-light)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.7" />
      </linearGradient>
      <linearGradient id="fw-plate-neg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent-2-glow)" stop-opacity="0.5" />
        <stop offset="0.5" stop-color="var(--c-velocity-light)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.65" />
      </linearGradient>
      <linearGradient id="fw-wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
        <stop offset="0.5" stop-color="var(--c-field)" stop-opacity="0.03" />
        <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.08" />
      </linearGradient>
      <radialGradient id="fw-charge" cx="0.32" cy="0.28" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.34" stop-color="var(--c-force)" />
        <stop offset="1" stop-color="var(--c-danger)" />
      </radialGradient>
      <radialGradient id="fw-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.45" stop-color="var(--c-force)" stop-opacity="0.4" />
        <stop offset="1" stop-color="var(--c-force)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="fw-node" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.4" stop-color="var(--c-accent)" stop-opacity="0.35" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="54" y="56" width="370" height="216" rx="12" fill="url(#fw-wash)" />
    <rect x="36" y="46" width="16" height="208" rx="3" fill="var(--c-accent)" fill-opacity="0.22" stroke="var(--c-accent)" stroke-width="1.5" />
    <rect x="39" y="52" width="4" height="196" rx="2" fill="url(#fw-plate-pos)" opacity="0.85" />
    <text x="28" y="155" text-anchor="end" fill="var(--c-accent)" font-size="12.5" font-weight="700">+</text>
    <rect x="425" y="46" width="16" height="208" rx="3" fill="var(--c-accent-2)" fill-opacity="0.2" stroke="var(--c-accent-2)" stroke-width="1.5" />
    <rect x="428" y="52" width="4" height="196" rx="2" fill="url(#fw-plate-neg)" opacity="0.85" />
    <text x="450" y="155" fill="var(--c-accent-2)" font-size="13.5" font-weight="700">−</text>
    <line x1="60" y1="66" x2="414" y2="66" stroke="var(--c-field)" stroke-width="1.2" stroke-opacity="0.45" />
    <line x1="60" y1="234" x2="414" y2="234" stroke="var(--c-field)" stroke-width="1.2" stroke-opacity="0.45" />
    <g stroke="var(--c-field)" stroke-width="2" stroke-opacity="0.9">
      <line x1="160" y1="150" x2="200" y2="150" />
      <line x1="230" y1="150" x2="270" y2="150" />
      <line x1="300" y1="150" x2="340" y2="150" />
    </g>
    <path d="M 200 145 L 211 150 L 200 155 Z" fill="var(--c-field)" />
    <path d="M 270 145 L 281 150 L 270 155 Z" fill="var(--c-field)" />
    <path d="M 340 145 L 351 150 L 340 155 Z" fill="var(--c-field)" />
    <circle cx="150" cy="150" r="25" fill="url(#fw-halo)" />
    <circle cx="150" cy="150" r="11" fill="url(#fw-charge)" stroke="var(--c-neutral-50)" stroke-width="1.5" />
    <ellipse cx="145.6" cy="145.4" rx="3.2" ry="2" fill="var(--c-neutral-50)" opacity="0.55" transform="rotate(-28 146 145)" />
    <text x="150" y="154.5" text-anchor="middle" fill="var(--c-neutral-50)" font-size="12" font-weight="700">+</text>
    <text x="150" y="127" text-anchor="middle" fill="var(--c-force)" font-size="12">A</text>
    <circle cx="330" cy="150" r="16" fill="url(#fw-node)" />
    <circle cx="330" cy="150" r="5" fill="var(--c-neutral-200)" />
    <text x="330" y="127" text-anchor="middle" fill="var(--c-neutral-300)" font-size="12">B</text>
    <line x1="150" y1="192" x2="330" y2="192" stroke="var(--c-text-dim)" stroke-width="1.1" />
    <line x1="150" y1="186" x2="150" y2="198" stroke="var(--c-text-dim)" stroke-width="1.1" />
    <line x1="330" y1="186" x2="330" y2="198" stroke="var(--c-text-dim)" stroke-width="1.1" />
    <text x="240" y="212" text-anchor="middle" fill="var(--c-neutral-300)" font-size="11">
      <tspan font-family="Inter, system-ui, sans-serif">沿电场线方向距离</tspan>
      <tspan font-style="italic" font-family="KaTeX_Math">d</tspan>
    </text>
    <g v-if="showAnalysis">
      <line x1="150" y1="150" x2="230" y2="150" stroke="var(--c-force)" stroke-width="9" stroke-linecap="round" opacity="0.12" />
      <line x1="150" y1="150" x2="230" y2="150" stroke="var(--c-force)" stroke-width="2.8" marker-end="url(#fw-f)" />
      <text x="190" y="140" text-anchor="middle" fill="var(--c-force)" font-size="10.5" font-style="italic" font-family="KaTeX_Math">F</text>
      <text x="190" y="236" text-anchor="middle" fill="var(--c-text-dim)" font-size="11" font-style="italic" font-family="KaTeX_Math">W = qU</text>
      <text x="190" y="252" text-anchor="middle" fill="var(--c-text-dim)" font-size="11" font-style="italic" font-family="KaTeX_Math">W = qEd</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ showAnalysis?: boolean }>();
</script>
