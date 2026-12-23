<script setup lang="ts">
// 玻璃片与云母片上石蜡的熔化：初态只有石蜡滴，点击后才展开熔化区域。
</script>

<template>
  <svg viewBox="0 0 840 280" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="wax-melt-glow">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.72" />
        <stop offset="65%" stop-color="var(--c-accent)" stop-opacity="0.3" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.08" />
      </radialGradient>
      <linearGradient id="wax-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#334155" stop-opacity="0.62" />
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.48" />
      </linearGradient>
      <linearGradient id="wax-mica" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3b2a14" stop-opacity="0.5" />
        <stop offset="100%" stop-color="#171008" stop-opacity="0.42" />
      </linearGradient>
      <radialGradient id="wax-drop" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#fff3c4" />
        <stop offset="45%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#9a5b10" />
      </radialGradient>
      <radialGradient id="wax-ambient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>

    <ellipse cx="220" cy="140" rx="175" ry="122" fill="url(#wax-ambient)" />
    <ellipse cx="620" cy="140" rx="175" ry="122" fill="url(#wax-ambient)" />

    <!-- 玻璃片：高光、侧边和一条斜向反光 -->
    <g>
      <rect x="70" y="44" width="300" height="176" rx="12" fill="rgba(0, 0, 0, 0.28)" />
      <rect x="66" y="36" width="300" height="176" rx="12" fill="url(#wax-glass)" stroke="rgba(148, 163, 184, 0.55)" stroke-width="2" />
      <path d="M 82 50 Q 216 40 350 50" fill="none" stroke="rgba(255, 255, 255, 0.22)" stroke-width="2" stroke-linecap="round" />
      <path d="M 88 198 L 208 48" fill="none" stroke="rgba(255, 255, 255, 0.07)" stroke-width="14" />
      <path d="M 320 198 L 352 156" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="8" />
    </g>

    <!-- 云母片：片状条纹 -->
    <g>
      <rect x="466" y="44" width="300" height="176" rx="12" fill="rgba(0, 0, 0, 0.28)" />
      <rect x="470" y="36" width="300" height="176" rx="12" fill="url(#wax-mica)" stroke="rgba(226, 168, 70, 0.42)" stroke-width="2" />
      <g stroke="rgba(226, 168, 70, 0.13)" stroke-width="1.4">
        <line x1="484" y1="66" x2="756" y2="66" />
        <line x1="484" y1="102" x2="756" y2="102" />
        <line x1="484" y1="148" x2="756" y2="148" />
        <line x1="484" y1="190" x2="756" y2="190" />
      </g>
      <path d="M 482 50 Q 620 40 758 50" fill="none" stroke="rgba(255, 255, 255, 0.12)" stroke-width="2" stroke-linecap="round" />
    </g>

    <g v-click="1">
      <circle cx="220" cy="124" r="54" fill="url(#wax-melt-glow)" stroke="var(--c-accent)" stroke-width="2" />
      <circle cx="220" cy="124" r="62" fill="none" stroke="var(--c-accent)" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.55" />
      <ellipse cx="620" cy="124" rx="96" ry="38" fill="url(#wax-melt-glow)" stroke="var(--c-accent)" stroke-width="2" />
      <ellipse cx="620" cy="124" rx="104" ry="45" fill="none" stroke="var(--c-accent)" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.55" />
      <text x="220" y="268" text-anchor="middle" font-size="15" fill="var(--c-accent)">熔化区域：圆形</text>
      <text x="620" y="268" text-anchor="middle" font-size="15" fill="var(--c-accent)">熔化区域：椭圆形</text>
    </g>

    <!-- 石蜡滴（常显）：带高光的蜡滴 -->
    <g>
      <circle cx="220" cy="124" r="14.5" fill="url(#wax-drop)" stroke="rgba(9, 13, 26, 0.65)" stroke-width="1.6" />
      <ellipse cx="215" cy="118" rx="4.4" ry="2.8" fill="rgba(255, 255, 255, 0.5)" transform="rotate(-30 215 118)" />
      <ellipse cx="620" cy="124" rx="18" ry="14" fill="url(#wax-drop)" stroke="rgba(9, 13, 26, 0.65)" stroke-width="1.6" />
      <ellipse cx="613" cy="117" rx="5" ry="2.8" fill="rgba(255, 255, 255, 0.5)" transform="rotate(-30 613 117)" />
      <text x="220" y="80" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">石蜡滴</text>
      <text x="620" y="80" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">石蜡滴</text>
    </g>

    <text x="220" y="248" text-anchor="middle" font-size="18" fill="var(--c-text)" font-weight="600">玻璃片</text>
    <text x="620" y="248" text-anchor="middle" font-size="18" fill="var(--c-text)" font-weight="600">云母片</text>
  </svg>
</template>
