<!-- 第 4 页：迎着光看横截面。自然光各方向振动都有，通过竖直透振方向的偏振片 P 后只剩竖直振动 -->
<template>
  <svg viewBox="0 0 880 300" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="pz-front-natural" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.20" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-front-p2" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.20" />
        <stop offset="52%" stop-color="#2dd4bf" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.02" />
      </radialGradient>
      <radialGradient id="pz-front-out" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.36" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-front-plate-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.22" />
        <stop offset="0.62" stop-color="#2dd4bf" stop-opacity="0.07" />
        <stop offset="1" stop-color="#2dd4bf" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-front-sheen" cx="30%" cy="23%" r="82%">
        <stop offset="0" stop-color="#ccfbf1" stop-opacity="0.2" />
        <stop offset="0.6" stop-color="#2dd4bf" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="pz-front-grid" x1="0" y1="70" x2="0" y2="246" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.2" />
        <stop offset="0.5" stop-color="#5eead4" stop-opacity="0.9" />
        <stop offset="1" stop-color="#2dd4bf" stop-opacity="0.2" />
      </linearGradient>
      <filter id="pz-front-bloom" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur stdDeviation="3.4" />
      </filter>
    </defs>
    <circle cx="126" cy="158" r="86" fill="url(#pz-front-natural)" />
    <template v-for="(item, index) in naturalArrows" :key="`na-${index}`">
      <CourseArrow :from="item.from" :to="item.to" stroke="var(--c-neutral-300)" :stroke-width="2" opacity="0.72" />
    </template>
    <circle cx="126" cy="158" r="8" fill="var(--c-accent)" opacity="0.72" />
    <text x="126" y="36" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="var(--c-text)">自然光</text>
    <text x="126" y="287" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="var(--c-text-dim)">各方向振动都有</text>
    <circle cx="440" cy="158" r="104" fill="url(#pz-front-plate-aura)" />
    <g>
      <circle cx="440" cy="158" r="88" fill="url(#pz-front-p2)" stroke="var(--c-physics)" stroke-width="2.4" />
      <circle cx="440" cy="158" r="85" fill="url(#pz-front-sheen)" />
      <path d="M 381 108 A 88 88 0 0 1 480 72" fill="none" stroke="#99f6e4" stroke-width="1.5" stroke-linecap="round" opacity="0.36" />
      <line
        v-for="offset in filterLines"
        :key="offset"
        :x1="440 + offset"
        :y1="158 - chord(offset)"
        :x2="440 + offset"
        :y2="158 + chord(offset)"
        stroke="url(#pz-front-grid)"
        :stroke-width="offset === 0 ? 3.4 : 1.5"
        :opacity="offset === 0 ? 0.9 : 0.34"
      />
      <g filter="url(#pz-front-bloom)" opacity="0.55">
        <CourseArrow :from="{ x: 440, y: 158 }" :to="{ x: 440, y: 82 }" stroke="var(--c-physics)" :stroke-width="3.2" />
        <CourseArrow :from="{ x: 440, y: 158 }" :to="{ x: 440, y: 234 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      </g>
      <CourseArrow :from="{ x: 440, y: 158 }" :to="{ x: 440, y: 82 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 440, y: 158 }" :to="{ x: 440, y: 234 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <circle cx="440" cy="158" r="5.5" fill="var(--c-physics)" />
    </g>
    <text x="440" y="36" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="var(--c-physics)">偏振片 P</text>
    <text x="440" y="287" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="var(--c-physics)">透振方向竖直</text>
    <text x="738" y="36" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="var(--c-accent)">透射光</text>
    <g v-if="transmitted">
      <circle cx="738" cy="158" r="86" fill="url(#pz-front-out)" />
      <g filter="url(#pz-front-bloom)" opacity="0.55">
        <CourseArrow :from="{ x: 738, y: 158 }" :to="{ x: 738, y: 88 }" stroke="var(--c-accent)" :stroke-width="4.5" />
        <CourseArrow :from="{ x: 738, y: 158 }" :to="{ x: 738, y: 228 }" stroke="var(--c-accent)" :stroke-width="4.5" />
      </g>
      <CourseArrow :from="{ x: 738, y: 158 }" :to="{ x: 738, y: 88 }" stroke="var(--c-accent)" :stroke-width="4.5" />
      <CourseArrow :from="{ x: 738, y: 158 }" :to="{ x: 738, y: 228 }" stroke="var(--c-accent)" :stroke-width="4.5" />
      <circle cx="738" cy="158" r="7" fill="var(--c-accent)" />
      <text x="738" y="287" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" fill="var(--c-accent)">偏振光：只沿竖直方向振动</text>
    </g>
    <g v-else>
      <circle cx="738" cy="158" r="62" fill="none" stroke="var(--c-neutral-600)" stroke-width="2" stroke-dasharray="7 8" opacity="0.8" />
      <text x="738" y="176" text-anchor="middle" font-family="system-ui, sans-serif" font-size="52" font-weight="700" fill="var(--c-neutral-600)">?</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ transmitted?: boolean }>();

const naturalArrows = Array.from({ length: 12 }, (_, index) => index * 15).flatMap((degree) => {
  const rad = (degree * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  return [1, -1].map((sign) => ({
    from: { x: 126 + sign * ux * 12, y: 158 + sign * uy * 12 },
    to: { x: 126 + sign * ux * 56, y: 158 + sign * uy * 56 },
  }));
});

const filterLines = [-66, -48, -24, 0, 24, 48, 66];
const chord = (offset: number): number => Math.sqrt(82 ** 2 - offset ** 2);
</script>
