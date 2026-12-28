<script setup lang="ts">
import { computed } from "vue";

const { showEnd = false } = defineProps<{ showEnd?: boolean }>();

const PIVOT = { x: 210, y: 150 };
const ARM = 112;
const BALL_RADIUS = 20;

const aPosition = computed(() => (showEnd ? { x: PIVOT.x, y: PIVOT.y - ARM } : { x: PIVOT.x - ARM, y: PIVOT.y }));
const bPosition = computed(() => (showEnd ? { x: PIVOT.x, y: PIVOT.y + ARM } : { x: PIVOT.x + ARM, y: PIVOT.y }));
</script>

<template>
  <!-- 第 22 页（轻杆两端小球例题）：水平静止 → 转到竖直位置。A 球（金）上摆到最高点、B 球（蓝）下摆到最低点，
       两球到 O 距离相等、同轴转动。视觉：渐变金属球 + 呼吸光晕 + 渐变轻杆 + 转动弧线与切向速度箭头。 -->
  <svg class="rod-system" viewBox="0 0 420 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="轻杆两端固定 A、B 两球，可绕中点 O 在竖直平面内转动">
    <defs>
      <linearGradient id="rod-bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.5" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
      <radialGradient id="rod-ball-a" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.42" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient id="rod-ball-b" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.42" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="rod-halo-a" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.5" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="rod-halo-b" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.5" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="rod-shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.6" flood-color="#020617" flood-opacity="0.62" />
      </filter>
      <filter id="rod-glow" x="-70%" y="-70%" width="240%" height="240%">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <!-- 转动轨迹（只在转到竖直位置后叠出） -->
    <g v-if="showEnd">
      <path class="rod-arc-a" d="M 98 150 A 112 112 0 0 1 210 38" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 9" opacity="0.5" />
      <path class="rod-arc-b" d="M 322 150 A 112 112 0 0 1 210 262" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 9" opacity="0.5" />
      <!-- 初始水平位置的虚影 -->
      <line x1="98" y1="150" x2="322" y2="150" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="8 8" opacity="0.45" />
      <circle cx="98" cy="150" r="20" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 5" opacity="0.45" />
      <circle cx="322" cy="150" r="20" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 5" opacity="0.45" />
    </g>

    <!-- 球的光晕 -->
    <circle :cx="aPosition.x" :cy="aPosition.y" r="44" fill="url(#rod-halo-a)" class="rod-breathe" />
    <circle :cx="bPosition.x" :cy="bPosition.y" r="44" fill="url(#rod-halo-b)" class="rod-breathe" />

    <!-- 轻杆 -->
    <g filter="url(#rod-shadow)">
      <line :x1="aPosition.x" :y1="aPosition.y" :x2="bPosition.x" :y2="bPosition.y" stroke="#cbd5e1" stroke-width="7.5" stroke-linecap="round" />
      <line :x1="aPosition.x" :y1="aPosition.y" :x2="bPosition.x" :y2="bPosition.y" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.55" />
    </g>

    <!-- A 球（金） -->
    <g filter="url(#rod-shadow)">
      <circle :cx="aPosition.x" :cy="aPosition.y" :r="BALL_RADIUS" fill="url(#rod-ball-a)" stroke="#fde68a" stroke-width="2.4" />
      <ellipse
        :cx="aPosition.x - 7"
        :cy="aPosition.y - 8"
        rx="5.6"
        ry="3.4"
        fill="#ffffff"
        opacity="0.8"
        transform="rotate(-28, aPosition.x - 7, aPosition.y - 8)"
      />
    </g>
    <text :x="aPosition.x" :y="aPosition.y + 7" text-anchor="middle" font-size="21" font-family="KaTeX_Main" font-weight="700" fill="#1e293b">A</text>

    <!-- B 球（蓝） -->
    <g filter="url(#rod-shadow)">
      <circle :cx="bPosition.x" :cy="bPosition.y" :r="BALL_RADIUS" fill="url(#rod-ball-b)" stroke="#bfdbfe" stroke-width="2.4" />
      <ellipse
        :cx="bPosition.x - 7"
        :cy="bPosition.y - 8"
        rx="5.6"
        ry="3.4"
        fill="#ffffff"
        opacity="0.8"
        transform="rotate(-28, bPosition.x - 7, bPosition.y - 8)"
      />
    </g>
    <text :x="bPosition.x" :y="bPosition.y + 7" text-anchor="middle" font-size="21" font-family="KaTeX_Main" font-weight="700" fill="#f8fafc">B</text>

    <!-- 转轴 O -->
    <circle cx="210" cy="150" r="15" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.6" />
    <circle cx="210" cy="150" r="8.5" fill="#0f172a" stroke="#f8fafc" stroke-width="3" />
    <circle cx="210" cy="150" r="2.8" fill="#fbbf24" />
    <text x="228" y="137" font-size="21" font-family="KaTeX_Math" font-style="italic" fill="#cbd5e1">O</text>

    <!-- 转到竖直位置后：两球的切向速度 -->
    <g v-if="showEnd">
      <g filter="url(#rod-glow)">
        <CourseArrow :from="{ x: 242, y: 28 }" :to="{ x: 300, y: 28 }" stroke="#7dd3fc" :stroke-width="3" />
        <CourseArrow :from="{ x: 184, y: 286 }" :to="{ x: 126, y: 286 }" stroke="#7dd3fc" :stroke-width="3" />
      </g>
      <text x="270" y="18" font-size="18" font-family="KaTeX_Math" font-style="italic" fill="#bae6fd">v<tspan dy="4" font-size="12">A</tspan></text>
      <text x="104" y="302" font-size="18" font-family="KaTeX_Math" font-style="italic" fill="#bae6fd">v<tspan dy="4" font-size="12">B</tspan></text>
    </g>
  </svg>
</template>

<style scoped>
.rod-system {
  display: block;

  width: 100%;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
}

.rod-breathe {
  animation: rod-breathe 3.4s ease-in-out infinite;
}

.rod-arc-a,
.rod-arc-b {
  animation: rod-arc 2.6s linear infinite;
}

@keyframes rod-breathe {
  0%,
  100% {
    opacity: 0.5;
  }

  50% {
    opacity: 1;
  }
}

@keyframes rod-arc {
  to {
    stroke-dashoffset: -42;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rod-breathe,
  .rod-arc-a,
  .rod-arc-b {
    animation: none;
  }
}
</style>
