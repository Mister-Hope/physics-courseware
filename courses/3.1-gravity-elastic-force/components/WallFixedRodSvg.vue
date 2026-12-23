<template>
  <!-- 第 32 页：一端嵌在墙里的杆（多力杆），弹力可以不沿杆（带剖线的墙体 + 锚固金属套 + 金属质感杆件） -->
  <svg class="fig" viewBox="0 0 300 190" style="max-width: 13.5rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wfr-wall" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-600) 72%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-500) 34%, transparent)" />
      </linearGradient>
      <linearGradient id="wfr-socket" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-200) 52%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-700) 78%, transparent)" />
      </linearGradient>
      <linearGradient id="wfr-rod" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
    </defs>

    <!-- 墙体与斜剖线 -->
    <rect x="10" y="26" width="34" height="140" fill="url(#wfr-wall)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <g stroke="color-mix(in srgb, var(--c-neutral-300) 55%, transparent)" stroke-width="1.6" stroke-linecap="round">
      <line x1="14" y1="36" x2="30" y2="50" />
      <line x1="14" y1="56" x2="30" y2="70" />
      <line x1="14" y1="76" x2="30" y2="90" />
      <line x1="14" y1="96" x2="30" y2="110" />
      <line x1="14" y1="116" x2="30" y2="130" />
      <line x1="14" y1="136" x2="30" y2="150" />
      <line x1="14" y1="156" x2="26" y2="168" />
      <line x1="32" y1="38" x2="40" y2="46" />
      <line x1="32" y1="78" x2="40" y2="86" />
      <line x1="32" y1="118" x2="40" y2="126" />
      <line x1="32" y1="158" x2="38" y2="164" />
    </g>

    <!-- 嵌固端金属套（杆件插入墙体处） -->
    <rect x="34" y="98" width="16" height="24" rx="4" fill="url(#wfr-socket)" stroke="var(--c-neutral-300)" stroke-width="2" />
    <line x1="38" y1="102" x2="46" y2="102" stroke="color-mix(in srgb, var(--c-neutral-50) 55%, transparent)" stroke-width="1.4" stroke-linecap="round" />

    <!-- 轻杆（水平嵌入墙体，金色渐变 + 上缘高光） -->
    <line x1="40" y1="110" x2="214" y2="110" stroke="url(#wfr-rod)" stroke-width="7" stroke-linecap="round" />
    <line x1="46" y1="108" x2="208" y2="108" stroke="color-mix(in srgb, var(--c-neutral-50) 72%, transparent)" stroke-width="1.8" stroke-linecap="round" />

    <!-- 弹力可以不沿杆 -->
    <CourseArrow :from="{ x: 214, y: 110 }" :to="{ x: 268, y: 40 }" stroke="var(--c-accent)" stroke-width="3.4" />
    <text x="150" y="178" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">一端嵌在墙里（多力杆）→ 可以不沿杆</text>
  </svg>
</template>
