<script setup lang="ts">
// 玻璃片与云母片上石蜡的熔化：初态只有石蜡滴，点击后才展开熔化区域。
</script>

<template>
  <svg viewBox="0 0 840 280" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="wax-melt-glow">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.72" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.18" />
      </radialGradient>
    </defs>
    <rect x="70" y="36" width="300" height="176" rx="12" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="2" />
    <rect x="470" y="36" width="300" height="176" rx="12" fill="var(--c-surface-solid)" stroke="var(--c-border)" stroke-width="2" />
    <text x="220" y="242" text-anchor="middle" font-size="17" fill="var(--c-text)" font-weight="600">玻璃片</text>
    <text x="620" y="242" text-anchor="middle" font-size="17" fill="var(--c-text)" font-weight="600">云母片</text>
    <g v-click="1">
      <circle cx="220" cy="124" r="52" fill="url(#wax-melt-glow)" stroke="var(--c-accent)" stroke-width="2" />
      <ellipse cx="620" cy="124" rx="94" ry="36" fill="url(#wax-melt-glow)" stroke="var(--c-accent)" stroke-width="2" />
      <text x="220" y="264" text-anchor="middle" font-size="15" fill="var(--c-accent)">熔化区域：圆形</text>
      <text x="620" y="264" text-anchor="middle" font-size="15" fill="var(--c-accent)">熔化区域：椭圆形</text>
    </g>
    <g>
      <circle cx="220" cy="124" r="15" fill="var(--c-accent)" stroke="var(--c-bg)" stroke-width="2" />
      <ellipse cx="620" cy="124" rx="18" ry="14" fill="var(--c-accent)" stroke="var(--c-bg)" stroke-width="2" />
      <text x="220" y="76" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">石蜡滴</text>
      <text x="620" y="76" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">石蜡滴</text>
    </g>
  </svg>
</template>
