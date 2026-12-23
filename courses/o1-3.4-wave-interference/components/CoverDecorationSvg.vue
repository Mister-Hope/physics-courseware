<!-- 封面装饰：两个波源发出的圆形波前相遇，叠加出稳定的干涉图样 -->
<template>
  <svg viewBox="0 0 320 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <filter id="wi-cc-soft" filterUnits="userSpaceOnUse" x="-30" y="-30" width="380" height="250">
        <feGaussianBlur stdDeviation="3.4" />
      </filter>
      <radialGradient id="wi-cc-core-a" gradientUnits="userSpaceOnUse" cx="112" cy="95" r="30">
        <stop offset="0" stop-color="#fff7dc" stop-opacity="0.95" />
        <stop offset="0.34" stop-color="#f4c66b" stop-opacity="0.5" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="wi-cc-core-b" gradientUnits="userSpaceOnUse" cx="208" cy="95" r="30">
        <stop offset="0" stop-color="#f5fbff" stop-opacity="0.95" />
        <stop offset="0.34" stop-color="#8ac6ff" stop-opacity="0.48" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="wi-cc-node-a" gradientUnits="userSpaceOnUse" cx="112" cy="95" r="5">
        <stop offset="0" stop-color="#fff6d8" />
        <stop offset="0.55" stop-color="#f0bd62" />
        <stop offset="1" stop-color="#c98e2c" />
      </radialGradient>
      <radialGradient id="wi-cc-node-b" gradientUnits="userSpaceOnUse" cx="208" cy="95" r="5">
        <stop offset="0" stop-color="#f0f9ff" />
        <stop offset="0.55" stop-color="#8fc9ff" />
        <stop offset="1" stop-color="#3b82f6" />
      </radialGradient>
      <linearGradient id="wi-cc-axis" gradientUnits="userSpaceOnUse" x1="160" y1="12" x2="160" y2="178">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0" />
        <stop offset="0.22" stop-color="#f1c97f" stop-opacity="0.75" />
        <stop offset="0.78" stop-color="#f1c97f" stop-opacity="0.75" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </linearGradient>
    </defs>
    <circle class="wi-cc-halo wi-cc-halo-a" cx="112" cy="95" r="30" fill="url(#wi-cc-core-a)" />
    <circle class="wi-cc-halo wi-cc-halo-b" cx="208" cy="95" r="30" fill="url(#wi-cc-core-b)" />
    <g fill="none" stroke-width="1.5" filter="url(#wi-cc-soft)" opacity="0.7">
      <circle
        v-for="ring in rings"
        :key="`glow-${ring.key}`"
        :cx="ring.cx"
        :cy="ring.cy"
        :r="ring.r"
        :stroke="ring.stroke"
        :stroke-dasharray="ring.dash"
        :opacity="ring.opacity"
      />
    </g>
    <g fill="none" stroke-width="1.5">
      <circle
        v-for="ring in rings"
        :key="ring.key"
        :cx="ring.cx"
        :cy="ring.cy"
        :r="ring.r"
        :stroke="ring.stroke"
        :stroke-dasharray="ring.dash"
        :opacity="ring.opacity"
      />
    </g>
    <line x1="160" y1="12" x2="160" y2="178" stroke="var(--c-accent)" stroke-width="1.2" stroke-dasharray="6 7" opacity="0.5" filter="url(#wi-cc-soft)" />
    <line x1="160" y1="12" x2="160" y2="178" stroke="url(#wi-cc-axis)" stroke-width="1.2" stroke-dasharray="6 7" opacity="0.9" />
    <g fill="var(--c-accent)" opacity="0.22" filter="url(#wi-cc-soft)">
      <circle cx="160" cy="40" r="8" />
      <circle cx="160" cy="95" r="8" />
      <circle cx="160" cy="150" r="8" />
    </g>
    <circle cx="112" cy="95" r="5" fill="url(#wi-cc-node-a)" />
    <circle cx="208" cy="95" r="5" fill="url(#wi-cc-node-b)" />
    <circle cx="160" cy="40" r="3.2" fill="var(--c-accent)" opacity="0.85" />
    <circle cx="160" cy="95" r="3.2" fill="var(--c-accent)" opacity="0.85" />
    <circle cx="160" cy="150" r="3.2" fill="var(--c-accent)" opacity="0.85" />
  </svg>
</template>

<script setup lang="ts">
interface Ring {
  key: string;
  cx: number;
  cy: number;
  r: number;
  stroke: string;
  dash: string;
  opacity: number;
}

const makeRings = (cx: number, cy: number, color: string, tag: string): Ring[] =>
  [22, 44, 66, 88, 110].map((r, i) => ({
    key: `${tag}${r}`,
    cx,
    cy,
    r,
    stroke: color,
    dash: i % 2 === 0 ? "5 6" : "",
    opacity: 0.6 - i * 0.09,
  }));

const rings: Ring[] = [...makeRings(112, 95, "var(--c-accent)", "a"), ...makeRings(208, 95, "var(--c-physics)", "b")];
</script>

<style scoped>
.wi-cc-halo {
  animation: wi-cc-breathe 4.6s ease-in-out infinite;
}

.wi-cc-halo-b {
  animation-delay: -2s;
}

@keyframes wi-cc-breathe {
  0%,
  100% {
    opacity: 0.62;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wi-cc-halo {
    animation: none;
    opacity: 0.8;
  }
}
</style>
