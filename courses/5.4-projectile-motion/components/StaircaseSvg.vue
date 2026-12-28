<script setup lang="ts">
/**
 * 楼梯例题示意图（5.4 抛体运动的规律）：小球从楼梯左上方水平抛出，可能落在不同高度的台阶顶面上。 干净版只画楼梯、地面、抛出点 O 与水平初速度 v0；`showAnalysis` 打开后再补上 A、B 两个候选落点， 以及表示水平距离（水平虚线）与下落高度（竖直虚线）的辅助线。 分步显示用
 * `visibility` 占位（只隐藏不删除），点击时已画出的内容不会位移。
 */
const STEP_W = 52;
const STEP_H = 30;
const STEPS = 6;
const START_X = 140;
const BASE_Y = 320;

const { showAnalysis = false } = defineProps<{
  /** 点击后出现：A、B 两个候选落点与水平距离 / 下落高度虚线 */
  showAnalysis?: boolean;
}>();

/** 抛出点：楼梯左上方，比最上面一级台阶低（平抛只能落到抛出点下方的台阶上） */
const origin = { x: 80, y: 180 };

/** 候选落点都取在台阶顶面上：A 近而低（下落多），B 远而高（下落少） */
const pointA = { x: 178, y: 290 };
const pointB = { x: 332, y: 200 };

/** A、B 两处虚线用不同颜色区分：A 灰、B 金 */
const candidates = [
  { label: "A", point: pointA, color: "#94a3b8" },
  { label: "B", point: pointB, color: "#e2a846" },
];

/** 楼梯折线：每级先竖踢面、再水平顶面，越往右越高 */
const stairPoints = [
  { x: START_X, y: BASE_Y },
  ...Array.from({ length: STEPS }, (_, i) => {
    const x0 = START_X + STEP_W * i;
    const top = BASE_Y - STEP_H * (i + 1);

    return [
      { x: x0, y: top },
      { x: x0 + STEP_W, y: top },
    ];
  }).flat(),
];
const stairPath = stairPoints.map((point, i) => `${i === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
</script>

<template>
  <div class="staircase">
    <svg viewBox="45 115 430 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小球从楼梯左上方水平抛出，可能落在不同高度的台阶上">
      <defs>
        <linearGradient id="stBody" x1="140" y1="140" x2="140" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-300)" stop-opacity="0.3" />
          <stop offset="45%" stop-color="var(--c-neutral-500)" stop-opacity="0.22" />
          <stop offset="100%" stop-color="var(--c-neutral-700)" stop-opacity="0.55" />
        </linearGradient>
        <linearGradient id="stEdge" x1="140" y1="140" x2="452" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-200)" />
          <stop offset="50%" stop-color="var(--c-neutral-300)" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" />
        </linearGradient>
        <linearGradient id="stSide" x1="0" y1="320" x2="0" y2="345" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-600)" stop-opacity="0.5" />
          <stop offset="100%" stop-color="var(--c-neutral-700)" stop-opacity="0" />
        </linearGradient>
        <radialGradient id="stBallHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.45" />
          <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="stBall" cx="35%" cy="30%" r="78%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="45%" stop-color="var(--c-neutral-200)" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" />
        </radialGradient>
      </defs>
      <!-- 地面阴影带与楼梯实体渐变 -->
      <rect x="140" :y="320" width="312" height="22" fill="url(#stSide)" />
      <SurfaceHatch :from="{ x: 50, y: 320 }" :to="{ x: 140, y: 320 }" side="below" />
      <path :d="`${stairPath} L 452 320 Z`" fill="url(#stBody)" />
      <path :d="stairPath" fill="none" stroke="#020617" stroke-width="5" opacity="0.35" transform="translate(1.5 2.5)" />
      <path :d="stairPath" fill="none" stroke="url(#stEdge)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />
      <path :d="stairPath" fill="none" stroke="#ffffff" stroke-width="1" stroke-linejoin="round" opacity="0.3" transform="translate(0 -1.3)" />
      <!-- 分步分析：候选落点与虚线 -->
      <g :class="{ 'vp-hidden': !showAnalysis }">
        <g v-for="item in candidates" :key="item.label">
          <line :x1="origin.x" :y1="origin.y" :x2="item.point.x" :y2="origin.y" :stroke="item.color" stroke-width="1.6" stroke-dasharray="8 6" opacity="0.85" />
          <line
            :x1="item.point.x"
            :y1="origin.y"
            :x2="item.point.x"
            :y2="item.point.y"
            :stroke="item.color"
            stroke-width="1.6"
            stroke-dasharray="8 6"
            opacity="0.85"
          />
          <circle :cx="item.point.x" :cy="item.point.y" r="11" :fill="item.color" opacity="0.24" />
          <circle :cx="item.point.x" :cy="item.point.y" r="6" :fill="item.color" stroke="#ffffff" stroke-width="1" stroke-opacity="0.7" />
          <text
            :x="item.point.x + 12"
            :y="item.point.y + 20"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="22"
            :fill="item.color"
            stroke="var(--c-bg-soft)"
            stroke-width="3"
            paint-order="stroke"
          >
            {{ item.label }}
          </text>
        </g>
      </g>
      <!-- 抛出点与初速度 -->
      <CourseArrow :from="origin" :to="{ x: 170, y: 180 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text x="106" y="164" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-velocity-light)">
        v
        <tspan font-family="KaTeX_Main" font-style="normal" font-size="14" dy="4">0</tspan>
      </text>
      <circle class="st-halo" :cx="origin.x" :cy="origin.y" r="16" fill="url(#stBallHalo)" />
      <circle :cx="origin.x" :cy="origin.y" r="6" fill="url(#stBall)" stroke="var(--c-velocity-light)" stroke-width="1.2" />
      <text x="54" y="188" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-neutral-200)">O</text>
    </svg>
  </div>
</template>

<style scoped>
.staircase {
  min-width: 0;
}

.staircase svg {
  display: block;
  width: 100%;
  height: auto;
}

/* 分步内容始终占位，只把"还没轮到"的藏起来：点击时只出现新元素，已有元素绝不位移 */
.vp-hidden {
  visibility: hidden;
}

.st-halo {
  animation: st-pulse 2.4s ease-in-out infinite alternate;
}

@keyframes st-pulse {
  from {
    opacity: 0.55;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .st-halo {
    animation: none;
  }
}
</style>
