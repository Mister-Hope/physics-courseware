<template>
  <!-- 用于第 3 页（引课提问页）：同一个抛出点 O 出发的五种抛出方向（竖直上抛 / 竖直下抛 / 平抛 / 斜上抛 / 斜下抛） -->
  <svg viewBox="0 0 880 470" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="从同一点 O 出发的五种抛出方向">
    <defs>
      <radialGradient id="ftpBallGrad" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#fff7cc" />
        <stop offset="38%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#b45309" />
      </radialGradient>
      <!-- 轨迹光泽：沿运动方向由亮青过渡到深青 -->
      <linearGradient id="ftpCurveUp" x1="150" y1="250" x2="770" y2="250" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-velocity-light)" />
        <stop offset="55%" stop-color="var(--c-physics)" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="ftpCurveFlat" x1="150" y1="250" x2="660" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-velocity-light)" />
        <stop offset="55%" stop-color="var(--c-physics)" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="ftpCurveDown" x1="150" y1="250" x2="520" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-velocity-light)" />
        <stop offset="55%" stop-color="var(--c-physics)" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0.55" />
      </linearGradient>
    </defs>

    <!-- 过抛出点 O(150,250) 的水平与竖直基准参考虚线 -->
    <line x1="64" y1="250" x2="816" y2="250" stroke="var(--c-text-dim)" stroke-width="1.6" opacity="0.4" stroke-dasharray="6 6" />
    <line x1="150" y1="44" x2="150" y2="444" stroke="var(--c-text-dim)" stroke-width="1.4" opacity="0.24" stroke-dasharray="5 6" />

    <!-- 右上角重力方向提示（只受重力 g 作用） -->
    <g opacity="0.9">
      <CourseArrow :from="{ x: 786, y: 54 }" :to="{ x: 786, y: 114 }" stroke="var(--c-accent)" stroke-width="2.6" />
      <text x="802" y="90" font-family="KaTeX_Math, 'Times New Roman', serif" font-style="italic" font-size="22" fill="var(--c-accent)">g</text>
    </g>

    <!-- 1. 斜上抛：严格的对称二次贝塞尔真抛物线（顶点 460,110，两端切线关于 x=460 对称） -->
    <path d="M 150 250 Q 460 -30 770 250" fill="none" stroke="var(--c-physics)" stroke-width="13" opacity="0.14" stroke-linecap="round" />
    <path d="M 150 250 Q 460 -30 770 250" fill="none" stroke="url(#ftpCurveUp)" stroke-width="3.2" stroke-linecap="round" />
    <path class="traj-flow" d="M 150 250 Q 460 -30 770 250" fill="none" stroke="var(--c-velocity-light)" stroke-width="3.2" stroke-linecap="round" />
    <CourseArrow :from="{ x: 749.2, y: 231.2 }" :to="{ x: 770, y: 250 }" stroke="var(--c-physics)" stroke-width="3.2" />

    <!-- 2. 平抛：起点 O 处切线严格水平（控制点 y=250），向下弯曲的真抛物线 -->
    <path d="M 150 250 Q 405 250 660 420" fill="none" stroke="var(--c-physics)" stroke-width="13" opacity="0.14" stroke-linecap="round" />
    <path d="M 150 250 Q 405 250 660 420" fill="none" stroke="url(#ftpCurveFlat)" stroke-width="3.2" stroke-linecap="round" />
    <path
      class="traj-flow traj-flow-late"
      d="M 150 250 Q 405 250 660 420"
      fill="none"
      stroke="var(--c-velocity-light)"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <CourseArrow :from="{ x: 636.7, y: 404.5 }" :to="{ x: 660, y: 420 }" stroke="var(--c-physics)" stroke-width="3.2" />

    <!-- 3. 斜下抛：起点沿右下方（切线指向控制点 335,305），受重力持续向下弯曲的真抛物线（消除原版 S 形拐点） -->
    <path d="M 150 250 Q 335 305 520 420" fill="none" stroke="var(--c-physics)" stroke-width="13" opacity="0.14" stroke-linecap="round" />
    <path d="M 150 250 Q 335 305 520 420" fill="none" stroke="url(#ftpCurveDown)" stroke-width="3.2" stroke-linecap="round" />
    <path
      class="traj-flow traj-flow-slow"
      d="M 150 250 Q 335 305 520 420"
      fill="none"
      stroke="var(--c-velocity-light)"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <CourseArrow :from="{ x: 496.2, y: 405.2 }" :to="{ x: 520, y: 420 }" stroke="var(--c-physics)" stroke-width="3.2" />

    <!-- 4. 竖直上抛 与 5. 竖直下抛（直线轨迹，带光晕底线） -->
    <circle cx="150" cy="250" r="46" fill="var(--c-accent)" opacity="0.07" />
    <CourseArrow :from="{ x: 150, y: 250 }" :to="{ x: 150, y: 74 }" stroke="var(--c-physics-light)" stroke-width="3.2" />
    <CourseArrow :from="{ x: 150, y: 250 }" :to="{ x: 150, y: 426 }" stroke="var(--c-physics-light)" stroke-width="3.2" />

    <!-- 曲线轨迹上的中间频闪小球虚影（增强抛体运动视觉直觉） -->
    <g class="strobe strobe-a">
      <circle cx="460" cy="110" r="11" fill="var(--c-physics)" opacity="0.16" />
      <circle cx="460" cy="110" r="5.5" fill="color-mix(in srgb, var(--c-physics) 30%, transparent)" stroke="var(--c-physics)" stroke-width="1.8" />
    </g>
    <g class="strobe strobe-b">
      <circle cx="405" cy="292.5" r="11" fill="var(--c-physics)" opacity="0.16" />
      <circle cx="405" cy="292.5" r="5.5" fill="color-mix(in srgb, var(--c-physics) 30%, transparent)" stroke="var(--c-physics)" stroke-width="1.8" />
    </g>
    <g class="strobe strobe-c">
      <circle cx="335" cy="320" r="11" fill="var(--c-physics)" opacity="0.16" />
      <circle cx="335" cy="320" r="5.5" fill="color-mix(in srgb, var(--c-physics) 30%, transparent)" stroke="var(--c-physics)" stroke-width="1.8" />
    </g>

    <!-- 公共抛出点 O（外圈呼吸光晕 + 金属质感小球） -->
    <circle class="origin-halo" cx="150" cy="250" r="24" fill="var(--c-accent)" opacity="0.16" />
    <circle
      cx="150"
      cy="250"
      r="14"
      fill="color-mix(in srgb, var(--c-accent) 20%, transparent)"
      stroke="color-mix(in srgb, var(--c-accent) 45%, transparent)"
      stroke-width="1.4"
    />
    <circle cx="150" cy="250" r="8.5" fill="url(#ftpBallGrad)" stroke="#fef08a" stroke-width="1.5" />
    <ellipse cx="147" cy="246.5" rx="3" ry="2" fill="#fffbe6" opacity="0.85" />
    <text
      x="120"
      y="242"
      font-family="KaTeX_Math, 'Times New Roman', serif"
      font-style="italic"
      font-size="24"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="3.5"
      paint-order="stroke"
    >
      O
    </text>

    <!-- 五种抛体运动名称标注（带深色描边防遮挡） -->
    <g font-family="KaTeX_Main, sans-serif" font-size="22" font-weight="600" stroke="var(--c-bg-soft)" stroke-width="3.5" paint-order="stroke">
      <text x="168" y="86" fill="#bae6fd">竖直上抛</text>
      <text x="168" y="426" fill="#bae6fd">竖直下抛</text>
      <text x="460" y="90" text-anchor="middle" fill="var(--c-neutral-200)">斜上抛</text>
      <text x="676" y="426" fill="var(--c-neutral-200)">平抛</text>
      <text x="534" y="426" fill="var(--c-neutral-200)">斜下抛</text>
    </g>
  </svg>
</template>

<style scoped>
/* 沿轨迹流动的高光虚线：让“抛出的方向感”一眼可见 */
.traj-flow {
  animation: traj-flow 2.6s linear infinite;
  stroke-dasharray: 2 30;
  stroke-dashoffset: 0;
}

.traj-flow-late {
  animation-delay: -0.7s;
}

.traj-flow-slow {
  animation-duration: 3.1s;
  animation-delay: -1.3s;
}

@keyframes traj-flow {
  from {
    stroke-dashoffset: 32;
  }

  to {
    stroke-dashoffset: -32;
  }
}

.origin-halo {
  animation: origin-breath 3.2s ease-in-out infinite;
}

@keyframes origin-breath {
  0%,
  100% {
    opacity: 0.1;
    r: 22px;
  }

  50% {
    opacity: 0.24;
    r: 28px;
  }
}

.strobe {
  animation: strobe-pulse 2.8s ease-in-out infinite;
}

.strobe-b {
  animation-delay: -0.9s;
}

.strobe-c {
  animation-delay: -1.8s;
}

@keyframes strobe-pulse {
  0%,
  100% {
    opacity: 0.45;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .traj-flow,
  .origin-halo,
  .strobe {
    animation: none;
  }
}
</style>
