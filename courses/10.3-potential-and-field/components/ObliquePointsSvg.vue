<template>
  <!-- 第 5 页：A、B 不在同一条电场线上，用"平移等势面 + 逐差"把路径接起来 -->
  <svg viewBox="0 0 440 268" width="440" height="268" font-family="Inter, system-ui, sans-serif">
    <defs>
      <marker id="ob-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--c-force)" />
      </marker>
      <linearGradient id="ob-plate-pos" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-glow)" stop-opacity="0.7" />
        <stop offset="0.35" stop-color="var(--c-accent-light)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="ob-plate-neg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-2-glow)" stop-opacity="0.55" />
        <stop offset="0.4" stop-color="var(--c-velocity-light)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="ob-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
        <stop offset="0.5" stop-color="var(--c-field)" stop-opacity="0.03" />
        <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.08" />
      </linearGradient>
      <radialGradient id="ob-charge" cx="0.32" cy="0.28" r="0.82">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.34" stop-color="var(--c-force)" />
        <stop offset="1" stop-color="var(--c-danger)" />
      </radialGradient>
      <radialGradient id="ob-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.4" stop-color="var(--c-force)" stop-opacity="0.45" />
        <stop offset="1" stop-color="var(--c-force)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ob-node" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.35" stop-color="var(--c-neutral-200)" stop-opacity="0.45" />
        <stop offset="1" stop-color="var(--c-neutral-200)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="42" y="45" width="366" height="182" rx="10" fill="url(#ob-wash)" />
    <rect x="40" y="30" width="370" height="13" rx="3" fill="url(#ob-plate-pos)" stroke="var(--c-accent)" stroke-width="1.4" />
    <rect x="40" y="225" width="370" height="13" rx="3" fill="url(#ob-plate-neg)" stroke="var(--c-accent-2)" stroke-width="1.4" />
    <g stroke="var(--c-field)" stroke-width="1.6" stroke-opacity="0.8">
      <line x1="75" y1="47" x2="75" y2="222" />
      <line x1="150" y1="47" x2="150" y2="222" />
      <line x1="225" y1="47" x2="225" y2="222" />
      <line x1="300" y1="47" x2="300" y2="222" />
      <line x1="375" y1="47" x2="375" y2="222" />
    </g>
    <g fill="var(--c-field)">
      <path d="M 70 82 L 80 82 L 75 93 Z" />
      <path d="M 145 82 L 155 82 L 150 93 Z" />
      <path d="M 220 82 L 230 82 L 225 93 Z" />
      <path d="M 295 82 L 305 82 L 300 93 Z" />
      <path d="M 370 82 L 380 82 L 375 93 Z" />
    </g>
    <circle cx="150" cy="96" r="23" fill="url(#ob-halo)" />
    <circle cx="150" cy="96" r="9" fill="url(#ob-charge)" stroke="var(--c-neutral-50)" stroke-width="1.5" />
    <text x="150" y="100" text-anchor="middle" fill="var(--c-neutral-50)" font-size="11" font-weight="700">+</text>
    <text x="150" y="79" text-anchor="middle" fill="var(--c-force)" font-size="12">A</text>
    <circle cx="300" cy="196" r="23" fill="url(#ob-halo)" />
    <circle cx="300" cy="196" r="9" fill="url(#ob-charge)" stroke="var(--c-neutral-50)" stroke-width="1.5" />
    <text x="300" y="200" text-anchor="middle" fill="var(--c-neutral-50)" font-size="11" font-weight="700">+</text>
    <text x="300" y="182" text-anchor="middle" fill="var(--c-force)" font-size="12">B</text>
    <g v-if="showAnalysis">
      <line x1="100" y1="96" x2="350" y2="96" stroke="var(--c-accent)" stroke-width="1.5" stroke-dasharray="6 5" stroke-opacity="0.85" />
      <text x="120" y="89" fill="var(--c-accent)" font-size="10.5">过 A 的等势面</text>
      <line x1="100" y1="196" x2="350" y2="196" stroke="var(--c-accent)" stroke-width="1.5" stroke-dasharray="6 5" stroke-opacity="0.85" />
      <text x="100" y="214" fill="var(--c-accent)" font-size="10.5">过 B 的等势面</text>
      <line x1="150" y1="96" x2="208" y2="96" stroke="var(--c-force)" stroke-width="2.5" opacity="0.14" />
      <line x1="150" y1="96" x2="208" y2="96" stroke="var(--c-force)" stroke-width="2.5" marker-end="url(#ob-f)" />
      <line x1="208" y1="96" x2="208" y2="196" stroke="var(--c-force)" stroke-width="2.5" marker-end="url(#ob-f)" />
      <line x1="208" y1="196" x2="300" y2="196" stroke="var(--c-force)" stroke-width="2.5" marker-end="url(#ob-f)" />
      <circle cx="208" cy="96" r="13" fill="url(#ob-node)" />
      <circle cx="208" cy="96" r="3.5" fill="var(--c-neutral-200)" />
      <circle cx="208" cy="196" r="13" fill="url(#ob-node)" />
      <circle cx="208" cy="196" r="3.5" fill="var(--c-neutral-200)" />
      <line x1="300" y1="140" x2="300" y2="190" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 4" />
      <line x1="286" y1="196" x2="300" y2="196" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <line x1="286" y1="96" x2="300" y2="96" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <line x1="300" y1="96" x2="300" y2="140" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="309" y="150" fill="var(--c-neutral-300)" font-size="10.5" font-style="italic" font-family="KaTeX_Math">d</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ showAnalysis?: boolean }>();
</script>
