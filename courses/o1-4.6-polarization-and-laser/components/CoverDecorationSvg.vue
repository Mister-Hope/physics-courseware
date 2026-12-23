<!-- 封面装饰：迎着光看横向平面，自然光各方向振动等强，经过偏振片后只留下沿透振方向的振动 -->
<template>
  <svg viewBox="0 0 340 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="pz-cover-natural" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-cover-polar" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="pz-cover-plate" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#5eead4" stop-opacity="0.26" />
        <stop offset="0.55" stop-color="#2dd4bf" stop-opacity="0.08" />
        <stop offset="1" stop-color="#0f766e" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id="pz-cover-sheen" cx="32%" cy="26%" r="80%">
        <stop offset="0" stop-color="#ccfbf1" stop-opacity="0.22" />
        <stop offset="0.62" stop-color="#2dd4bf" stop-opacity="0" />
      </radialGradient>
      <filter id="pz-cover-soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
    </defs>
    <circle cx="68" cy="91" r="55" fill="url(#pz-cover-natural)" />
    <g>
      <template v-for="(item, index) in naturalArrows" :key="`n-${index}`">
        <CourseArrow :from="item.from" :to="item.to" stroke="var(--c-neutral-300)" :stroke-width="1.8" opacity="0.72" />
      </template>
    </g>
    <g transform="translate(175 91)">
      <ellipse cx="0" cy="0" rx="45" ry="45" fill="url(#pz-cover-plate)" stroke="var(--c-physics)" stroke-width="2.3" />
      <ellipse cx="0" cy="0" rx="41" ry="41" fill="url(#pz-cover-sheen)" />
      <path d="M -34 -16 A 45 45 0 0 1 14 -43" fill="none" stroke="#99f6e4" stroke-width="1.4" stroke-linecap="round" opacity="0.34" />
      <line
        v-for="x in filterLines"
        :key="x"
        :x1="x"
        :y1="-halfChord(x)"
        :x2="x"
        :y2="halfChord(x)"
        stroke="var(--c-physics)"
        stroke-width="1.25"
        opacity="0.5"
      />
      <g filter="url(#pz-cover-soft)" opacity="0.55">
        <CourseArrow :from="{ x: 0, y: 0 }" :to="{ x: 0, y: -34 }" stroke="var(--c-physics)" :stroke-width="2.8" />
        <CourseArrow :from="{ x: 0, y: 0 }" :to="{ x: 0, y: 34 }" stroke="var(--c-physics)" :stroke-width="2.8" />
      </g>
      <CourseArrow :from="{ x: 0, y: 0 }" :to="{ x: 0, y: -34 }" stroke="var(--c-physics)" :stroke-width="2.8" />
      <CourseArrow :from="{ x: 0, y: 0 }" :to="{ x: 0, y: 34 }" stroke="var(--c-physics)" :stroke-width="2.8" />
    </g>
    <circle cx="284" cy="91" r="46" fill="url(#pz-cover-polar)" />
    <g filter="url(#pz-cover-soft)" opacity="0.55">
      <CourseArrow :from="{ x: 284, y: 91 }" :to="{ x: 284, y: 48 }" stroke="var(--c-accent)" :stroke-width="4" />
      <CourseArrow :from="{ x: 284, y: 91 }" :to="{ x: 284, y: 134 }" stroke="var(--c-accent)" :stroke-width="4" />
    </g>
    <CourseArrow :from="{ x: 284, y: 91 }" :to="{ x: 284, y: 48 }" stroke="var(--c-accent)" :stroke-width="4" />
    <CourseArrow :from="{ x: 284, y: 91 }" :to="{ x: 284, y: 134 }" stroke="var(--c-accent)" :stroke-width="4" />
    <text x="68" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" fill="var(--c-text-dim)">自然光</text>
    <text x="175" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" fill="var(--c-physics)">偏振片</text>
    <text x="284" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" fill="var(--c-accent)">偏振光</text>
  </svg>
</template>

<script setup lang="ts">
const naturalArrows = [0, 30, 60, 90, 120, 150].flatMap((degree) => {
  const rad = (degree * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  return [1, -1].map((sign) => ({
    from: { x: 68 + sign * ux * 8, y: 91 + sign * uy * 8 },
    to: { x: 68 + sign * ux * 43, y: 91 + sign * uy * 43 },
  }));
});

const filterLines = [-32, -21, -10, 10, 21, 32];
const halfChord = (x: number): number => Math.sqrt(45 ** 2 - x ** 2);
</script>
