<template>
  <!-- 第 32 页：两端都是铰链的二力杆，弹力一定沿杆（金属质感杆件 + 铰链销钉靶环） -->
  <svg class="fig" viewBox="0 0 300 190" style="max-width: 13.5rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tfr-plate" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-200) 46%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-700) 72%, transparent)" />
      </linearGradient>
      <linearGradient id="tfr-rod" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
    </defs>

    <!-- 两端固定铰链座（圆角金属板） -->
    <rect x="6" y="118" width="38" height="34" rx="7" fill="url(#tfr-plate)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <line x1="12" y1="123" x2="38" y2="123" stroke="color-mix(in srgb, var(--c-neutral-50) 50%, transparent)" stroke-width="1.6" stroke-linecap="round" />
    <rect x="256" y="28" width="38" height="34" rx="7" fill="url(#tfr-plate)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <line x1="262" y1="33" x2="288" y2="33" stroke="color-mix(in srgb, var(--c-neutral-50) 50%, transparent)" stroke-width="1.6" stroke-linecap="round" />

    <!-- 轻杆：主体金色渐变 + 上缘高光 -->
    <line x1="38" y1="134" x2="262" y2="44" stroke="url(#tfr-rod)" stroke-width="7" stroke-linecap="round" />
    <line x1="46" y1="129" x2="254" y2="46.5" stroke="color-mix(in srgb, var(--c-neutral-50) 72%, transparent)" stroke-width="1.8" stroke-linecap="round" />

    <!-- 两端铰链销钉：外环 + 内销 -->
    <circle cx="38" cy="134" r="10" fill="var(--c-bg-soft)" stroke="var(--c-velocity-light)" stroke-width="3" />
    <circle cx="38" cy="134" r="3.4" fill="var(--c-velocity-light)" />
    <circle cx="262" cy="44" r="10" fill="var(--c-bg-soft)" stroke="var(--c-velocity-light)" stroke-width="3" />
    <circle cx="262" cy="44" r="3.4" fill="var(--c-velocity-light)" />

    <!-- 弹力沿杆方向 -->
    <CourseArrow :from="{ x: 262, y: 44 }" :to="{ x: 292, y: 31 }" stroke="var(--c-accent)" stroke-width="3.4" />
    <text x="150" y="178" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">两端都是铰链（二力杆）→ 沿杆</text>
  </svg>
</template>
