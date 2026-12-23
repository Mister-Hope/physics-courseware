<script setup lang="ts">
/** 封面右下角装饰（10.5 带电粒子在电场中的运动）：左侧加速电场、右侧偏转电场与荧光屏，金色轨迹把两者连起来。 */
</script>

<template>
  <svg viewBox="0 0 200 140" width="300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="c105-plate" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0.75" />
        <stop offset="100%" stop-color="currentColor" stop-opacity="0.25" />
      </linearGradient>
      <linearGradient id="c105-wash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="c105-spot" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.55" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g fill="currentColor" opacity="0.1">
      <rect x="14" y="30" width="6" height="76" rx="2" />
      <rect x="44" y="30" width="6" height="76" rx="2" />
      <rect x="76" y="46" width="86" height="5" rx="2" />
      <rect x="76" y="90" width="86" height="5" rx="2" />
    </g>
    <rect x="20" y="30" width="24" height="76" fill="url(#c105-wash)" opacity="0.6" />
    <rect x="76" y="51" width="86" height="39" fill="url(#c105-wash)" opacity="0.5" />
    <rect x="14" y="30" width="6" height="76" rx="2" fill="url(#c105-plate)" />
    <rect x="44" y="30" width="6" height="76" rx="2" fill="url(#c105-plate)" />
    <CourseArrow :from="{ x: 42, y: 50 }" :to="{ x: 22, y: 50 }" stroke="currentColor" stroke-width="1.6" opacity="0.4" />
    <CourseArrow :from="{ x: 42, y: 69 }" :to="{ x: 22, y: 69 }" stroke="currentColor" stroke-width="1.6" opacity="0.4" />
    <CourseArrow :from="{ x: 42, y: 88 }" :to="{ x: 22, y: 88 }" stroke="currentColor" stroke-width="1.6" opacity="0.4" />
    <rect x="76" y="46" width="86" height="5" rx="2" fill="url(#c105-plate)" />
    <rect x="76" y="90" width="86" height="5" rx="2" fill="url(#c105-plate)" />
    <line x1="15.2" y1="33" x2="15.2" y2="103" stroke="var(--c-neutral-50)" stroke-width="1" opacity="0.25" />
    <line x1="45.2" y1="33" x2="45.2" y2="103" stroke="var(--c-neutral-50)" stroke-width="1" opacity="0.25" />
    <line x1="78" y1="47.2" x2="160" y2="47.2" stroke="var(--c-neutral-50)" stroke-width="1" opacity="0.25" />
    <line x1="78" y1="91.2" x2="160" y2="91.2" stroke="var(--c-neutral-50)" stroke-width="1" opacity="0.25" />
    <CourseArrow :from="{ x: 100, y: 58 }" :to="{ x: 100, y: 84 }" stroke="currentColor" stroke-width="1.6" opacity="0.4" />
    <CourseArrow :from="{ x: 132, y: 58 }" :to="{ x: 132, y: 84 }" stroke="currentColor" stroke-width="1.6" opacity="0.4" />
    <path d="M 22 69 L 76 69 Q 120 69 160 54 L 181 50" fill="none" stroke="var(--c-accent)" stroke-width="8" stroke-linecap="round" opacity="0.14" />
    <path d="M 22 69 L 76 69 Q 120 69 160 54 L 181 50" fill="none" stroke="var(--c-accent)" stroke-width="2" stroke-linecap="round" opacity="0.9" />
    <line x1="186" y1="22" x2="186" y2="116" stroke="currentColor" stroke-width="8" opacity="0.08" />
    <line x1="186" y1="22" x2="186" y2="116" stroke="currentColor" stroke-width="2" opacity="0.55" />
    <circle cx="181" cy="50" r="13" fill="url(#c105-spot)" />
    <circle cx="181" cy="50" r="3.2" fill="var(--c-accent)" />
  </svg>
</template>
