<script setup lang="ts">
// 第 28 页：圆锥摆。小球在水平面内做匀速圆周运动，悬线与竖直方向成 θ。
// showForces：画出拉力、重力和二者的合力（指向圆心）。
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const P = { x: 250, y: 42 };
const C = { x: 372, y: 205 };
const O = { x: 250, y: 205 };
/** 拉力大小使竖直分量与重力箭头等长，便于看出合力水平。 */
const T = { x: 305.7, y: 114.8 };
const G = { x: 372, y: 295 };
const N = { x: 305.7, y: 205 };
</script>

<template>
  <svg viewBox="0 0 520 360" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圆锥摆：小球在水平面内做匀速圆周运动，悬线与竖直方向成角 θ">
    <defs>
      <linearGradient id="cpCeil" x1="0" y1="34" x2="0" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="48%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="cpString" x1="250" y1="42" x2="372" y2="205" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="45%" stop-color="var(--c-velocity-light)" />
        <stop offset="100%" stop-color="var(--c-velocity)" />
      </linearGradient>
      <radialGradient id="cpBob" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="42%" stop-color="var(--c-accent-light)" />
        <stop offset="82%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </radialGradient>
      <radialGradient id="cpBobHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.36" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 天花板支架与悬点 -->
    <rect x="180" y="34" width="140" height="10" rx="4" fill="url(#cpCeil)" stroke="var(--c-neutral-500)" stroke-width="1.2" />
    <line x1="184" y1="35.7" x2="316" y2="35.7" stroke="#ffffff" stroke-width="1.2" opacity="0.45" stroke-linecap="round" />
    <rect x="242" y="42" width="16" height="9" rx="2" fill="var(--c-neutral-600)" stroke="var(--c-neutral-300)" stroke-width="1.2" />
    <circle :cx="P.x" :cy="P.y" r="5.5" fill="var(--c-neutral-600)" stroke="var(--c-neutral-200)" stroke-width="1.2" />
    <!-- 小球在水平面内的圆周轨迹（透视椭圆）与半径、竖直轴虚线 -->
    <ellipse cx="250" cy="205" rx="122" ry="25" fill="none" stroke="var(--c-velocity)" stroke-width="1.4" stroke-dasharray="4 8" opacity="0.32" />
    <line :x1="P.x" :y1="P.y" :x2="O.x" :y2="O.y" stroke="var(--c-neutral-300)" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.68" />
    <line :x1="O.x" :y1="O.y" :x2="C.x" :y2="C.y" stroke="var(--c-velocity-light)" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.78" />
    <!-- 悬线：柔光底 + 渐变主线 + 高光 -->
    <line :x1="P.x" :y1="P.y" :x2="C.x" :y2="C.y" stroke="var(--c-velocity)" stroke-width="8" opacity="0.13" stroke-linecap="round" />
    <line :x1="P.x" :y1="P.y" :x2="C.x" :y2="C.y" stroke="url(#cpString)" stroke-width="3" stroke-linecap="round" />
    <line x1="253.4" y1="53.4" x2="363.2" y2="194.4" stroke="#ffffff" stroke-width="1" opacity="0.4" stroke-linecap="round" />
    <!-- 摆角 θ 弧：柔光底 + 亮蓝弧 -->
    <path d="M 250 100 A 58 58 0 0 0 291.5 88.6" fill="none" stroke="var(--c-velocity)" stroke-width="9" opacity="0.16" stroke-linecap="round" />
    <path d="M 250 100 A 58 58 0 0 0 291.5 88.6" fill="none" stroke="var(--c-velocity-light)" stroke-width="2.2" stroke-linecap="round" />
    <text
      x="271"
      y="108"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      fill="var(--c-velocity-light)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      θ
    </text>
    <text
      x="315"
      y="100"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      fill="var(--c-velocity)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      L
    </text>
    <text
      x="310"
      y="195"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <circle :cx="O.x" :cy="O.y" r="13" fill="var(--c-velocity)" opacity="0.16" />
    <circle :cx="O.x" :cy="O.y" r="3.4" fill="var(--c-velocity-light)" />
    <text
      :x="O.x"
      :y="O.y + 26"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="16"
      fill="var(--c-neutral-200)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      O
    </text>
    <!-- 摆球：径向立体金球 + 柔光晕 + 镜面高光 -->
    <circle :cx="C.x" :cy="C.y" r="29" fill="url(#cpBobHalo)" class="cp-bob-glow" />
    <circle :cx="C.x" :cy="C.y" r="15" fill="url(#cpBob)" stroke="var(--c-accent-light)" stroke-width="2" />
    <ellipse :cx="C.x - 5.2" :cy="C.y - 5.4" rx="4.6" ry="3.2" fill="#ffffff" opacity="0.75" transform="rotate(-25 366.8 199.6)" />
    <g v-if="showForces">
      <line :x1="T.x" :y1="T.y" :x2="N.x" :y2="N.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.75" />
      <line :x1="G.x" :y1="G.y" :x2="N.x" :y2="N.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.75" />
      <CourseArrow :from="C" :to="T" stroke="var(--c-velocity)" :stroke-width="3" />
      <CourseArrow :from="C" :to="G" stroke="var(--c-force)" :stroke-width="3" />
      <CourseArrow :from="C" :to="N" stroke="var(--c-accent)" :stroke-width="3.3" />
      <text
        x="278"
        y="151"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-velocity)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text x="278" y="155" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-velocity)" text-anchor="end">T</text>
      <text
        :x="G.x + 8"
        :y="G.y + 8"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-force)"
        text-anchor="start"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        G
      </text>
      <text
        :x="N.x + 8"
        :y="N.y + 26"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-accent)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text :x="N.x + 8" :y="N.y + 30" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-accent)" text-anchor="middle">n</text>
    </g>
  </svg>
</template>

<style scoped>
.cp-bob-glow {
  animation: cp-glow 2.6s ease-in-out infinite alternate;
}

@keyframes cp-glow {
  from {
    opacity: 0.55;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cp-bob-glow {
    animation: none;
  }
}
</style>
