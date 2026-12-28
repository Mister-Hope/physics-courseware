<template>
  <!-- 第 5 页：细直棒、均匀球、圆柱的重心位置（立体材质重绘：金属细棒、高光球面、带端面的圆柱；重心以带脉冲光晕的靶环标出） -->
  <svg class="fig" viewBox="0 0 620 176" style="max-width: 27rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cg-rod" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-200) 72%, transparent)" />
        <stop offset="45%" stop-color="color-mix(in srgb, var(--c-text-dim) 42%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-600) 62%, transparent)" />
      </linearGradient>
      <radialGradient id="cg-sphere" cx="36%" cy="30%" r="74%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-50) 88%, transparent)" />
        <stop offset="38%" stop-color="color-mix(in srgb, var(--c-neutral-300) 55%, transparent)" />
        <stop offset="78%" stop-color="color-mix(in srgb, var(--c-neutral-500) 42%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-700) 70%, transparent)" />
      </radialGradient>
      <linearGradient id="cg-cyl-side" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-600) 62%, transparent)" />
        <stop offset="28%" stop-color="color-mix(in srgb, var(--c-neutral-200) 62%, transparent)" />
        <stop offset="58%" stop-color="color-mix(in srgb, var(--c-text-dim) 40%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-700) 68%, transparent)" />
      </linearGradient>
      <linearGradient id="cg-cyl-top" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-300) 50%, transparent)" />
        <stop offset="40%" stop-color="color-mix(in srgb, var(--c-neutral-50) 55%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-500) 48%, transparent)" />
      </linearGradient>
      <radialGradient id="cg-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-force) 55%, transparent)" />
        <stop offset="60%" stop-color="color-mix(in srgb, var(--c-force) 22%, transparent)" />
        <stop offset="100%" stop-color="transparent" />
      </radialGradient>
    </defs>

    <!-- ==================== 1. 细直棒 · 中点 ==================== -->
    <g>
      <rect x="30" y="70" width="150" height="26" rx="9" fill="url(#cg-rod)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
      <line x1="44" y1="75.5" x2="166" y2="75.5" stroke="color-mix(in srgb, var(--c-neutral-50) 58%, transparent)" stroke-width="2.4" stroke-linecap="round" />
      <line x1="40" y1="89" x2="170" y2="89" stroke="color-mix(in srgb, var(--c-neutral-700) 55%, transparent)" stroke-width="1.6" stroke-linecap="round" />
      <line x1="105" y1="50" x2="105" y2="116" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.85" />
      <circle class="cg-pulse" cx="105" cy="83" r="16" fill="url(#cg-halo)" />
      <circle cx="105" cy="83" r="8.5" fill="color-mix(in srgb, var(--c-bg-soft) 82%, transparent)" stroke="var(--c-force)" stroke-width="1.8" />
      <circle cx="105" cy="83" r="4.2" fill="var(--c-force)" />
      <text x="105" y="162" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">细直棒 · 中点</text>
    </g>

    <!-- ==================== 2. 均匀球 · 球心 ==================== -->
    <g>
      <circle cx="275" cy="83" r="40" fill="url(#cg-sphere)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
      <ellipse cx="261" cy="64" rx="13" ry="7.5" transform="rotate(-28 261 64)" fill="color-mix(in srgb, var(--c-neutral-50) 64%, transparent)" />
      <path
        d="M 244 104 A 36 36 0 0 0 304 102"
        fill="none"
        stroke="color-mix(in srgb, var(--c-neutral-50) 22%, transparent)"
        stroke-width="3"
        stroke-linecap="round"
      />
      <line x1="275" y1="30" x2="275" y2="136" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.85" />
      <circle class="cg-pulse" cx="275" cy="83" r="16" fill="url(#cg-halo)" />
      <circle cx="275" cy="83" r="8.5" fill="color-mix(in srgb, var(--c-bg-soft) 82%, transparent)" stroke="var(--c-force)" stroke-width="1.8" />
      <circle cx="275" cy="83" r="4.2" fill="var(--c-force)" />
      <text x="275" y="162" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">均匀球 · 球心</text>
    </g>

    <!-- ==================== 3. 圆柱 · 轴线中点 ==================== -->
    <g>
      <!-- 柱体侧面（底缘圆弧） -->
      <path
        d="M 424 56 L 424 112 A 30 10 0 0 0 484 112 L 484 56 Z"
        fill="url(#cg-cyl-side)"
        stroke="var(--c-neutral-300)"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <!-- 顶部椭圆面 -->
      <ellipse cx="454" cy="56" rx="30" ry="10" fill="url(#cg-cyl-top)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
      <ellipse cx="454" cy="56" rx="21" ry="6" fill="none" stroke="color-mix(in srgb, var(--c-neutral-50) 42%, transparent)" stroke-width="1.4" />
      <!-- 侧壁高光条 -->
      <line
        x1="436"
        y1="66"
        x2="436"
        y2="112"
        stroke="color-mix(in srgb, var(--c-neutral-50) 46%, transparent)"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.75"
      />
      <line
        x1="472"
        y1="68"
        x2="472"
        y2="108"
        stroke="color-mix(in srgb, var(--c-neutral-700) 46%, transparent)"
        stroke-width="3"
        stroke-linecap="round"
        opacity="0.7"
      />
      <line x1="454" y1="30" x2="454" y2="140" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.85" />
      <circle class="cg-pulse" cx="454" cy="84" r="16" fill="url(#cg-halo)" />
      <circle cx="454" cy="84" r="8.5" fill="color-mix(in srgb, var(--c-bg-soft) 82%, transparent)" stroke="var(--c-force)" stroke-width="1.8" />
      <circle cx="454" cy="84" r="4.2" fill="var(--c-force)" />
      <text x="454" y="162" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">圆柱 · 轴线中点</text>
    </g>
  </svg>
</template>

<style scoped>
/* 重心靶环的柔和呼吸光晕（尊重减少动态偏好） */
.cg-pulse {
  transform-origin: center;
  transform-box: fill-box;
  animation: cg-pulse 2.6s ease-in-out infinite;
}

@keyframes cg-pulse {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(0.86);
  }

  50% {
    opacity: 1;
    transform: scale(1.12);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-pulse {
    animation: none;
  }
}
</style>
