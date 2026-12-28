<script setup lang="ts">
// 第 27 页：水平转盘上拴有细绳的物块（俯视）。showForces：画出沿半径指向圆心的合力箭头。
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const O = { x: 210, y: 150 };
const B = { x: 306, y: 95 };
const dx = O.x - B.x;
const dy = O.y - B.y;
const d = Math.hypot(dx, dy);
const target = { x: B.x + (dx / d) * 70, y: B.y + (dy / d) * 70 };
</script>

<template>
  <svg viewBox="0 0 420 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="tether-discFill" cx="50%" cy="48%" r="54%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.2" />
        <stop offset="48%" stop-color="var(--c-neutral-700)" stop-opacity="0.24" />
        <stop offset="84%" stop-color="var(--c-velocity)" stop-opacity="0.12" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" stop-opacity="0.34" />
      </radialGradient>
      <linearGradient id="tether-rim" x1="90" y1="30" x2="330" y2="270" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="32%" stop-color="var(--c-neutral-500)" />
        <stop offset="66%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="tether-rimHi" x1="110" y1="50" x2="310" y2="250" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8" />
        <stop offset="30%" stop-color="#ffffff" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="tether-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4d6" />
        <stop offset="32%" stop-color="var(--c-accent-light)" />
        <stop offset="68%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#9a6516" />
      </linearGradient>
      <radialGradient id="tether-hub" cx="36%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="52%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </radialGradient>
      <radialGradient id="tether-blockGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.4" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 俯视转盘：径向渐染台面 + 金属包边 + 冷蓝外溢柔光 -->
    <circle :cx="O.x" :cy="O.y" r="134" fill="none" stroke="var(--c-velocity)" stroke-width="5" opacity="0.1" />
    <circle :cx="O.x" :cy="O.y" r="120" fill="url(#tether-discFill)" stroke="var(--c-neutral-700)" stroke-width="6" />
    <circle :cx="O.x" :cy="O.y" r="120" fill="none" stroke="url(#tether-rim)" stroke-width="2.2" />
    <circle :cx="O.x" :cy="O.y" r="114" fill="none" stroke="url(#tether-rimHi)" stroke-width="1.2" opacity="0.55" />
    <!-- 随盘转动的刻线环与跑道弧（缓慢旋转，仅作匀速转动的动效线索；不参与几何/受力） -->
    <g class="tether-spin">
      <circle :cx="O.x" :cy="O.y" r="101" fill="none" stroke="var(--c-velocity-light)" stroke-width="1.6" stroke-dasharray="26 16 5 16" opacity="0.32" />
      <g stroke="var(--c-neutral-200)" stroke-width="1.2" opacity="0.3" stroke-linecap="round">
        <line
          v-for="k in 12"
          :key="`tk-${k}`"
          :x1="O.x + 108 * Math.cos(((k - 1) * Math.PI) / 6)"
          :y1="O.y + 108 * Math.sin(((k - 1) * Math.PI) / 6)"
          :x2="O.x + 114 * Math.cos(((k - 1) * Math.PI) / 6)"
          :y2="O.y + 114 * Math.sin(((k - 1) * Math.PI) / 6)"
        />
      </g>
      <circle :cx="O.x" :cy="O.y" r="68" fill="none" stroke="var(--c-velocity)" stroke-width="1.2" stroke-dasharray="3 11" opacity="0.28" />
    </g>
    <!-- 转动方向弧与箭头 -->
    <path d="M 179.4 34.4 A 120 120 0 0 1 266.8 50.6" fill="none" stroke="var(--c-accent)" stroke-width="8" opacity="0.14" stroke-linecap="round" />
    <path d="M 179.4 34.4 A 120 120 0 0 1 266.8 50.6" fill="none" stroke="var(--c-accent-light)" stroke-width="2.4" stroke-linecap="round" />
    <path d="M 274.6 55.2 L 261.2 54.0 L 267.1 45.0 Z" fill="var(--c-accent-light)" />
    <text x="228" y="24" font-family="KaTeX_Main" font-size="16" fill="var(--c-accent-light)" text-anchor="middle">匀速转动</text>
    <!-- 细绳：柔光底 + 暖金绳芯 -->
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-velocity)" stroke-width="9" opacity="0.12" stroke-linecap="round" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-accent-light)" stroke-width="2.8" stroke-linecap="round" />
    <line :x1="O.x" :y1="O.y - 1" :x2="B.x" :y2="B.y - 1" stroke="#ffffff" stroke-width="0.8" opacity="0.38" stroke-linecap="round" />
    <!-- 转轴 O：双圈金属轮毂 -->
    <circle :cx="O.x" :cy="O.y" r="11" fill="var(--c-velocity)" opacity="0.16" />
    <circle :cx="O.x" :cy="O.y" r="5.4" fill="url(#tether-hub)" stroke="var(--c-neutral-200)" stroke-width="1.2" />
    <circle :cx="O.x" :cy="O.y" r="2" fill="var(--c-neutral-200)" />
    <text :x="O.x - 12" :y="O.y + 22" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-neutral-300)" text-anchor="end">O</text>
    <!-- 物块：投影 + 金色渐变倒角 + 顶面高光/凹槽 -->
    <circle :cx="B.x" :cy="B.y" r="27" fill="url(#tether-blockGlow)" />
    <rect :x="B.x - 11" :y="B.y - 9" width="24" height="24" rx="6" fill="#020617" opacity="0.4" />
    <rect :x="B.x - 12" :y="B.y - 12" width="24" height="24" rx="5.5" fill="url(#tether-block)" stroke="#fff3d1" stroke-width="1.6" />
    <rect :x="B.x - 9" :y="B.y - 9" width="18" height="18" rx="3.4" fill="none" stroke="#7c4a0a" stroke-width="1" opacity="0.36" />
    <line :x1="B.x - 7.6" :y1="B.y - 9.2" :x2="B.x + 6.8" :y2="B.y - 9.2" stroke="#ffffff" stroke-width="1.4" opacity="0.78" stroke-linecap="round" />
    <rect :x="B.x - 3.4" :y="B.y - 3.4" width="6.8" height="6.8" rx="2" fill="#5b3606" opacity="0.42" />
    <circle :cx="B.x - 1.2" :cy="B.y - 1.2" r="1" fill="#fff7e6" opacity="0.6" />
    <text
      :x="B.x + 20"
      :y="B.y - 16"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      fill="var(--c-text-dim)"
      text-anchor="start"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <g v-if="showForces">
      <CourseArrow :from="B" :to="target" stroke="var(--c-physics)" :stroke-width="3.3" />
      <text
        :x="target.x - 12"
        :y="target.y - 8"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-physics)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text :x="target.x - 5" :y="target.y - 4" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-physics)" text-anchor="end">
        n
      </text>
    </g>
  </svg>
</template>

<style scoped>
.tether-spin {
  transform-origin: 210px 150px;
  transform-box: view-box;
  animation: tether-slow-spin 16s linear infinite;
}

@keyframes tether-slow-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tether-spin {
    animation: none;
  }
}
</style>
