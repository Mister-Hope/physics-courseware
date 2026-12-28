<script setup lang="ts">
/**
 * 第 9 页练习题图（教材图 8.2-8）：足球在地面 1 被踢出，升到最高点 2（高 h），落到地面 3。
 *
 * 干净版只有地面、轨迹、三个位置与最高点的高度 h（题给的量常显）； showForces：点击后才在三个位置上出现重力 G（都从球的几何中心竖直向下）。
 *
 * ViewBox 580×300，exercise-split 的图栏里按固有尺寸 340×176 渲染。
 */
const { showForces = false } = defineProps<{
  /** 点击后出现：三个位置上的重力箭头 */
  showForces?: boolean;
}>();

const P1 = { x: 90, y: 205 };
const P2 = { x: 300, y: 80 };
const P3 = { x: 510, y: 205 };
</script>

<template>
  <svg viewBox="0 0 580 300" width="340" height="176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="足球被踢出后升到最高点再落到地面">
    <defs>
      <linearGradient id="fps-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0d1b36" stop-opacity="0" />
        <stop offset="1" stop-color="#10244a" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="fps-arc" x1="90" y1="205" x2="510" y2="205" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="#fcd34d" />
        <stop offset="1" stop-color="#f472b6" stop-opacity="0.6" />
      </linearGradient>
      <linearGradient id="fps-h" x1="0" y1="80" x2="0" y2="240" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.55" />
      </linearGradient>
      <radialGradient id="fps-ball" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.42" stop-color="#e2e8f0" />
        <stop offset="0.8" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </radialGradient>
      <radialGradient id="fps-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.55" />
        <stop offset="0.55" stop-color="#fbbf24" stop-opacity="0.16" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <filter id="fps-soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <rect x="20" y="34" width="540" height="232" rx="24" fill="url(#fps-bg)" />
    <ellipse cx="300" cy="240" rx="190" ry="30" fill="#3b82f6" opacity="0.1" filter="url(#fps-soft)" />
    <SurfaceHatch :from="{ x: 40, y: 240 }" :to="{ x: 550, y: 240 }" side="below" :thickness="12" :gap="20" />
    <line x1="44" y1="240" x2="546" y2="240" stroke="#93c5fd" stroke-opacity="0.45" stroke-width="1.4" />

    <path d="M 90 205 Q 300 -45 510 205" fill="none" stroke="#fcd34d" stroke-width="9" stroke-linecap="round" opacity="0.13" filter="url(#fps-soft)" />
    <path d="M 90 205 Q 300 -45 510 205" fill="none" stroke="url(#fps-arc)" stroke-width="2.8" stroke-dasharray="10 7" stroke-linecap="round" class="fps-arc" />
    <line :x1="P2.x" :y1="P2.y" :x2="452" :y2="P2.y" stroke="#93c5fd" stroke-opacity="0.62" stroke-width="1.6" stroke-dasharray="5 5" />
    <line x1="452" y1="80" x2="452" y2="240" stroke="#fbbf24" stroke-width="9" stroke-linecap="round" opacity="0.18" filter="url(#fps-soft)" />
    <line x1="452" y1="80" x2="452" y2="240" stroke="url(#fps-h)" stroke-width="2.6" />
    <line x1="443" y1="80" x2="461" y2="80" stroke="#fcd34d" stroke-width="2.6" stroke-linecap="round" />
    <line x1="443" y1="240" x2="461" y2="240" stroke="#e2a846" stroke-width="2.6" stroke-linecap="round" />
    <text x="468" y="166" font-size="23" fill="#fde68a" class="fps-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan>
    </text>

    <g class="fps-ball">
      <circle :cx="P1.x" :cy="P1.y" r="26" fill="url(#fps-halo)" />
      <circle :cx="P2.x" :cy="P2.y" r="26" fill="url(#fps-halo)" />
      <circle :cx="P3.x" :cy="P3.y" r="26" fill="url(#fps-halo)" />
    </g>
    <circle :cx="P1.x" :cy="P1.y" r="12.5" fill="url(#fps-ball)" stroke="#f8fafc" stroke-opacity="0.72" stroke-width="1.3" />
    <circle :cx="P2.x" :cy="P2.y" r="12.5" fill="url(#fps-ball)" stroke="#f8fafc" stroke-opacity="0.72" stroke-width="1.3" />
    <circle :cx="P3.x" :cy="P3.y" r="12.5" fill="url(#fps-ball)" stroke="#f8fafc" stroke-opacity="0.72" stroke-width="1.3" />
    <g fill="#334155" opacity="0.72">
      <polygon :points="`${P1.x},${P1.y - 4} ${P1.x + 4},${P1.y - 1} ${P1.x + 2.5},${P1.y + 4} ${P1.x - 2.5},${P1.y + 4} ${P1.x - 4},${P1.y - 1}`" />
      <polygon :points="`${P2.x},${P2.y - 4} ${P2.x + 4},${P2.y - 1} ${P2.x + 2.5},${P2.y + 4} ${P2.x - 2.5},${P2.y + 4} ${P2.x - 4},${P2.y - 1}`" />
      <polygon :points="`${P3.x},${P3.y - 4} ${P3.x + 4},${P3.y - 1} ${P3.x + 2.5},${P3.y + 4} ${P3.x - 2.5},${P3.y + 4} ${P3.x - 4},${P3.y - 1}`" />
    </g>
    <text :x="P1.x - 26" :y="P1.y - 8" font-size="21" font-weight="700" fill="#dbeafe" class="fps-lbl">1</text>
    <text :x="P2.x - 7" :y="P2.y - 24" font-size="21" font-weight="700" fill="#fde68a" class="fps-lbl">2</text>
    <text :x="P3.x + 20" :y="P3.y + 24" font-size="21" font-weight="700" fill="#fbcfe8" class="fps-lbl">3</text>

    <g v-if="showForces">
      <CourseArrow :from="P1" :to="{ x: P1.x, y: P1.y + 30 }" stroke="var(--c-force)" :stroke-width="2.8" label="G" :label-dx="-16" :label-dy="6" />
      <CourseArrow :from="P2" :to="{ x: P2.x, y: P2.y + 30 }" stroke="var(--c-force)" :stroke-width="2.8" label="G" :label-dx="-16" :label-dy="6" />
      <CourseArrow :from="P3" :to="{ x: P3.x, y: P3.y + 30 }" stroke="var(--c-force)" :stroke-width="2.8" label="G" :label-dx="-16" :label-dy="6" />
    </g>
  </svg>
</template>

<style scoped>
.fps-lbl {
  paint-order: stroke;
  stroke: #0a1630;
  stroke-linejoin: round;
  stroke-width: 3.4px;
}

.fps-arc {
  animation: fps-march 1.6s linear infinite;
}

.fps-ball {
  transform-origin: center;
  transform-box: fill-box;
  animation: fps-pulse 3.6s ease-in-out infinite;
}

@keyframes fps-march {
  to {
    stroke-dashoffset: -34;
  }
}

@keyframes fps-pulse {
  0%,
  100% {
    opacity: 0.72;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fps-arc,
  .fps-ball {
    animation: none;
  }
}
</style>
