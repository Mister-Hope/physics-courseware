<template>
  <!-- 第 24 页：两端都是铰链的二力杆——弹力一定沿杆。（取自 3.1 轻杆模型那一页） -->
  <svg class="figure" viewBox="0 0 300 190" style="max-width: 14rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tfr-pin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.9" />
        <stop offset="0.55" stop-color="var(--c-velocity-light)" stop-opacity="0.75" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.7" />
      </linearGradient>
      <linearGradient id="tfr-rod" x1="38" y1="134" x2="262" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.45" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="color-mix(in srgb, var(--c-accent) 55%, #7c3f00)" />
      </linearGradient>
    </defs>
    <rect
      x="6"
      y="118"
      width="32"
      height="32"
      rx="4"
      fill="url(#tfr-pin)"
      stroke="var(--c-velocity-light)"
      stroke-width="2"
    />
    <rect
      x="262"
      y="28"
      width="32"
      height="32"
      rx="4"
      fill="url(#tfr-pin)"
      stroke="var(--c-velocity-light)"
      stroke-width="2"
    />
    <line x1="38" y1="134" x2="262" y2="44" stroke="url(#tfr-rod)" stroke-width="7" stroke-linecap="round" />
    <line x1="46" y1="128.6" x2="254" y2="46.8" stroke="var(--c-neutral-50)" stroke-width="1.3" stroke-linecap="round" opacity="0.36" />
    <circle cx="38" cy="134" r="9" fill="url(#tfr-pin)" stroke="var(--c-velocity-light)" stroke-width="2.6" />
    <circle cx="262" cy="44" r="9" fill="url(#tfr-pin)" stroke="var(--c-velocity-light)" stroke-width="2.6" />
    <CourseArrow :from="{ x: 262, y: 44 }" :to="{ x: 292, y: 31 }" stroke="var(--c-accent)" :stroke-width="3.4" />
  </svg>
</template>
