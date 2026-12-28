<!-- 引课（第 2 页）：苹果落向地面，月亮却绕着地球转 —— 让苹果落地的力和让月亮绕地球转的力，是不是同一种力？ -->
<script setup lang="ts">
/** 地球与月球（月球绕地球的圆轨道） */
const EARTH = { x: 390, y: 150 };
const EARTH_R = 46;
const MOON_ORBIT = 80;
const MOON_ANGLE = (-55 * Math.PI) / 180;
const moon = {
  x: EARTH.x + MOON_ORBIT * Math.cos(MOON_ANGLE),
  y: EARTH.y + MOON_ORBIT * Math.sin(MOON_ANGLE),
};

/** 树上的苹果与正在下落的苹果 */
const apples = [
  { x: 104, y: 104 },
  { x: 152, y: 86 },
  { x: 118, y: 134 },
];
const FALLING = { x: 172, y: 172 };
</script>

<template>
  <svg
    viewBox="0 0 520 250"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="苹果树上的苹果成熟后落向地面；远处的地球吸引着沿圆轨道运行的月球。"
  >
    <defs>
      <linearGradient id="ap-trunk" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-surface-solid)" />
        <stop offset="0.48" stop-color="var(--c-accent)" stop-opacity="0.72" />
        <stop offset="0.7" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-surface-solid)" />
      </linearGradient>
      <linearGradient id="ap-canopy" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0" stop-color="var(--c-ok)" stop-opacity="0.44" />
        <stop offset="0.55" stop-color="var(--c-ok)" stop-opacity="0.2" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id="ap-apple" cx="0.34" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.32" stop-color="var(--c-danger)" />
        <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0.62" />
      </radialGradient>
      <linearGradient id="ap-trail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-danger)" stop-opacity="0" />
        <stop offset="0.5" stop-color="var(--c-danger)" stop-opacity="0.55" />
        <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0.3" />
      </linearGradient>
      <filter id="ap-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5" /></filter>
    </defs>
    <ellipse cx="125" cy="228" rx="78" ry="6" fill="var(--c-bg-soft)" opacity="0.72" />
    <SurfaceHatch :from="{ x: 16, y: 228 }" :to="{ x: 236, y: 228 }" side="below" :thickness="14" :gap="22" />
    <path
      d="M 104 228 C 112 210 118 190 120 172 C 114 162 104 150 98 142 L 106 135 C 116 144 124 156 127 164 C 132 150 142 138 154 128 L 162 134 C 148 148 140 164 137 180 C 140 198 145 213 148 228 Z"
      fill="url(#ap-trunk)"
      stroke="var(--c-accent)"
      stroke-opacity="0.48"
      stroke-width="1.4"
    />
    <path
      d="M 123 222 C 121 202 126 186 126 168 M 133 222 C 130 200 134 184 132 170 M 124 170 C 118 158 110 150 104 144 M 129 168 C 134 156 144 144 152 136"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="1.2"
      opacity="0.42"
      stroke-linecap="round"
    />
    <path
      d="M 126 34 C 141 27 158 33 167 46 C 184 44 196 58 194 76 C 204 90 198 110 184 118 C 180 132 164 141 148 136 C 138 148 116 148 104 138 C 88 142 72 131 72 114 C 58 104 56 86 66 74 C 66 57 82 44 98 46 C 104 37 115 34 126 34 Z"
      fill="url(#ap-canopy)"
      stroke="var(--c-ok)"
      stroke-width="1.7"
      stroke-opacity="0.72"
    />
    <path
      d="M 126 34 C 141 27 158 33 167 46 C 184 44 196 58 194 76 C 204 90 198 110 184 118"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="1.2"
      opacity="0.2"
      stroke-linecap="round"
    />
    <g fill="none" stroke="var(--c-ok)" stroke-width="1.1" opacity="0.38" stroke-linecap="round">
      <path
        d="M 88 72 C 100 62 114 60 128 66 M 144 58 C 158 55 170 62 176 74 M 76 96 C 86 98 98 96 106 88 M 118 114 C 132 112 144 104 150 94 M 164 124 C 174 116 180 104 179 94"
      />
    </g>
    <g opacity="0.7">
      <ellipse cx="104" cy="62" rx="8" ry="3.4" transform="rotate(-28 104 62)" fill="var(--c-ok)" />
      <ellipse cx="166" cy="72" rx="7" ry="3" transform="rotate(26 166 72)" fill="var(--c-ok)" />
      <ellipse cx="76" cy="104" rx="6" ry="2.8" transform="rotate(-20 76 104)" fill="var(--c-ok)" />
      <ellipse cx="180" cy="108" rx="6.5" ry="2.8" transform="rotate(34 180 108)" fill="var(--c-ok)" />
    </g>
    <g v-for="apple in apples" :key="`${apple.x}-${apple.y}`" :transform="`translate(${apple.x} ${apple.y})`">
      <circle r="9" fill="var(--c-danger)" opacity="0.5" filter="url(#ap-glow)" />
      <circle r="6.6" fill="url(#ap-apple)" stroke="var(--c-danger)" stroke-width="1" />
      <path d="M 0 -6 Q 2 -10 5 -10" fill="none" stroke="var(--c-accent)" stroke-width="1.4" stroke-linecap="round" />
      <ellipse cx="2.2" cy="-2.4" rx="1.7" ry="1.1" fill="var(--c-text)" opacity="0.72" />
    </g>
    <line :x1="FALLING.x" y1="122" :x2="FALLING.x" y2="203" stroke="url(#ap-trail)" stroke-width="1.8" stroke-dasharray="4 5" />
    <path
      :d="`M ${FALLING.x - 13} 145 L ${FALLING.x - 13} 153 M ${FALLING.x - 5} 139 L ${FALLING.x - 5} 150 M ${FALLING.x + 3} 139 L ${FALLING.x + 3} 150`"
      stroke="var(--c-danger)"
      stroke-width="1.4"
      stroke-linecap="round"
      opacity="0.54"
    />
    <circle :cx="FALLING.x" :cy="FALLING.y" r="14" fill="var(--c-danger)" opacity="0.42" filter="url(#ap-glow)" />
    <circle :cx="FALLING.x" :cy="FALLING.y" r="8.6" fill="url(#ap-apple)" stroke="var(--c-danger)" stroke-width="1.3" />
    <ellipse :cx="FALLING.x - 2.8" :cy="FALLING.y - 3.4" rx="2.6" ry="1.5" transform="rotate(-28 165 165)" fill="var(--c-text)" opacity="0.7" />
    <path
      :d="`M ${FALLING.x} ${FALLING.y - 8} Q ${FALLING.x + 3} ${FALLING.y - 13} ${FALLING.x + 7} ${FALLING.y - 12}`"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <CourseArrow :from="{ x: FALLING.x, y: FALLING.y + 16 }" :to="{ x: FALLING.x, y: 224 }" stroke="var(--c-danger)" :stroke-width="2.8" />
    <rect :x="FALLING.x + 11" :y="FALLING.y - 10" width="42" height="24" rx="8" fill="var(--c-bg)" opacity="0.76" />
    <text :x="FALLING.x + 20" :y="FALLING.y + 8" font-size="15" fill="var(--c-danger)" font-family="KaTeX_Main">苹果</text>
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="MOON_ORBIT" fill="none" stroke="var(--c-accent-2)" stroke-width="4" opacity="0.28" filter="url(#ap-glow)" />
    <circle :cx="EARTH.x" :cy="EARTH.y" :r="MOON_ORBIT" fill="none" stroke="var(--c-accent-2)" stroke-width="1.4" stroke-dasharray="3 6" opacity="0.68" />
    <g fill="var(--c-text)" opacity="0.5">
      <circle cx="468" cy="54" r="1.2" />
      <circle cx="490" cy="116" r="1" />
      <circle cx="478" cy="206" r="1.3" />
      <circle cx="446" cy="224" r="1" />
      <circle cx="310" cy="58" r="1" />
    </g>
    <CelestialEarth :x="EARTH.x" :y="EARTH.y" :r="EARTH_R" label="地球" :label-size="15" />
    <CelestialMoon :x="moon.x" :y="moon.y" :r="10" label="月球" :label-size="15" />
  </svg>
</template>
