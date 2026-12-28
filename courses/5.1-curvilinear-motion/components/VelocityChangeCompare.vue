<!--
  用于第 17 页（曲线运动是变速运动）：物体沿弯曲轨迹运动、速率始终不变，
  取两个时刻的速度 v₁、v₂（长度都是 100、方向不同），点击后补出速度的变化量 Δv。
  几何：轨迹取半径 200 的一段圆弧（圆心角 90°），P₁ = (169,159)、P₂ = (451,159) 都在弧上，
  两处切线互相垂直，所以 Δv = v₂ − v₁ 不为零（|Δv| = 2 × 100 × sin45° ≈ 141）。
  Δv 的作图用平行四边形表示：把 v₁ 平移到 P₂（虚线箭头）、再把"起点→起点""终点→终点"连起来（虚线边），
  从平移后的 v₁ 末端指向 v₂ 末端的那条边就是 Δv。
-->
<template>
  <svg
    viewBox="0 0 620 420"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="曲线运动：两个时刻的速度矢量长度相同、方向不同，用平行四边形作出速度的变化量"
  >
    <defs>
      <radialGradient id="vccArcGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-physics)" stop-opacity="0" />
        <stop offset="70%" stop-color="var(--c-physics)" stop-opacity="0.06" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0.22" />
      </radialGradient>
      <linearGradient
        id="vccArcStroke"
        x1="169"
        y1="159"
        x2="451"
        y2="159"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stop-color="var(--c-velocity-light)" />
        <stop offset="50%" stop-color="var(--c-physics)" />
        <stop offset="100%" stop-color="var(--c-physics-light)" />
      </linearGradient>
    </defs>

    <!-- 圆心 O 与扇形底色：把“转过的角度”显现出来 -->
    <circle cx="310" cy="300.8" r="3.4" fill="var(--c-text-dim)" opacity="0.8" />
    <text
      x="318"
      y="322"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="22"
      fill="var(--c-text-dim)"
      opacity="0.85"
    >
      O
    </text>
    <path d="M 310 300.8 L 169 159 L 451 159 Z" fill="var(--c-physics)" opacity="0.07" />
    <line
      x1="310"
      y1="300.8"
      x2="169"
      y2="159"
      stroke="var(--c-text-dim)"
      stroke-width="1.6"
      stroke-dasharray="5 7"
      opacity="0.45"
    />
    <line
      x1="310"
      y1="300.8"
      x2="451"
      y2="159"
      stroke="var(--c-text-dim)"
      stroke-width="1.6"
      stroke-dasharray="5 7"
      opacity="0.45"
    />
    <path
      d="M 275.5 266.1 A 49 49 0 0 1 344.5 266.1"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.8"
      opacity="0.6"
    />

    <!-- 轨迹圆弧：外发光 + 渐变主线 + 流动亮段 -->
    <path
      d="M 169 159 A 200 200 0 0 1 451 159"
      fill="none"
      stroke="var(--c-physics)"
      stroke-width="16"
      opacity="0.1"
      stroke-linecap="round"
    />
    <path
      d="M 169 159 A 200 200 0 0 1 451 159"
      fill="none"
      stroke="url(#vccArcStroke)"
      stroke-width="4"
      stroke-linecap="round"
    />
    <path
      class="arc-flow"
      d="M 169 159 A 200 200 0 0 1 451 159"
      fill="none"
      stroke="#ffffff"
      stroke-width="4"
      stroke-linecap="round"
      stroke-dasharray="3 22"
      opacity="0.7"
    />

    <g class="vec-glow">
      <CourseArrow
        :from="{ x: 169, y: 159 }"
        :to="{ x: 240, y: 88.5 }"
        stroke="var(--c-velocity-light)"
        :stroke-width="3.6"
      />
      <CourseArrow
        :from="{ x: 451, y: 159 }"
        :to="{ x: 522, y: 229.5 }"
        stroke="var(--c-velocity-light)"
        :stroke-width="3.6"
      />
    </g>

    <g v-click="1">
      <!-- 平行四边形底色 -->
      <path
        d="M 169 159 L 240 88.5 L 522 88.5 L 522 229.5 L 451 159 Z"
        fill="var(--c-accent)"
        opacity="0.06"
      />
      <line
        x1="169"
        y1="159"
        x2="451"
        y2="159"
        stroke="var(--c-text-dim)"
        stroke-width="2.2"
        stroke-dasharray="7 6"
        opacity="0.65"
      />
      <line
        x1="240"
        y1="88.5"
        x2="522"
        y2="88.5"
        stroke="var(--c-text-dim)"
        stroke-width="2.2"
        stroke-dasharray="7 6"
        opacity="0.65"
      />
      <CourseArrow
        :from="{ x: 451, y: 159 }"
        :to="{ x: 522, y: 88.5 }"
        stroke="var(--c-text-dim)"
        :stroke-width="2.6"
        stroke-dasharray="7 5"
      />
      <g class="vec-glow">
        <CourseArrow
          :from="{ x: 522, y: 88.5 }"
          :to="{ x: 522, y: 229.5 }"
          stroke="var(--c-accent)"
          :stroke-width="3.8"
        />
      </g>
      <circle
        cx="522"
        cy="88.5"
        r="5"
        fill="var(--c-accent-light)"
        stroke="var(--c-bg-soft)"
        stroke-width="1.6"
      />
      <circle
        cx="522"
        cy="229.5"
        r="5"
        fill="var(--c-accent-light)"
        stroke="var(--c-bg-soft)"
        stroke-width="1.6"
      />
      <text
        x="536"
        y="166"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="28"
        fill="var(--c-accent-light)"
        stroke="var(--c-bg-soft)"
        stroke-width="5"
        paint-order="stroke"
      >
        Δv
      </text>
    </g>
    <circle cx="169" cy="159" r="11" fill="var(--c-physics)" opacity="0.16" />
    <circle
      cx="169"
      cy="159"
      r="5"
      fill="var(--c-neutral-50)"
      stroke="var(--c-physics)"
      stroke-width="2"
    />
    <circle cx="451" cy="159" r="11" fill="var(--c-physics)" opacity="0.16" />
    <circle
      cx="451"
      cy="159"
      r="5"
      fill="var(--c-neutral-50)"
      stroke="var(--c-physics)"
      stroke-width="2"
    />
    <text
      x="196"
      y="112"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="28"
      fill="var(--c-velocity-light)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      v
      <tspan font-family="KaTeX_Main" font-style="normal" font-size="18" dy="6">1</tspan>
    </text>
    <text
      x="506"
      y="258"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="28"
      fill="var(--c-velocity-light)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      v
      <tspan font-family="KaTeX_Main" font-style="normal" font-size="18" dy="6">2</tspan>
    </text>
    <text
      v-click="1"
      x="310"
      y="398"
      font-family="KaTeX_Main"
      font-size="22"
      fill="var(--c-text-dim)"
      text-anchor="middle"
    >
      速率没变，速度也变了 —— Δv 不为零
    </text>
  </svg>
</template>

<style scoped>
.vec-glow {
  filter: drop-shadow(0 0 4px color-mix(in srgb, var(--c-physics) 45%, transparent));
}

.arc-flow {
  animation: vcc-flow 2.8s linear infinite;
}

@keyframes vcc-flow {
  from {
    stroke-dashoffset: 25;
  }

  to {
    stroke-dashoffset: -25;
  }
}

@media (prefers-reduced-motion: reduce) {
  .arc-flow {
    animation: none;
  }
}
</style>
