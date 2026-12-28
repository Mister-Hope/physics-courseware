<script setup lang="ts">
// 临界问题（羽毛球 / 乒乓球恰好过网又不出界）的题目图，用于 5.4「平抛运动的位移与轨迹」的例题。
// 干净状态只有题干元素：地面、球网（含白色网带）、击球点 O、已给的水平初速度 v0、
// O 到网的距离 L1、网到右侧边界的距离 L2；
// showAnalysis 打开后才画"恰好擦过网顶、正好落在边界上"的抛物线并标出擦网点。图上不标任何数值。
// 说明：下标单独用一个 <text> 跟着写（不用 <tspan>）——格式化工具会把带 <tspan> 的文字断成多行，
// 行间空白会在 SVG 里渲染成 "L 1" 这样的空隙。
const { showAnalysis = false } = defineProps<{ showAnalysis?: boolean }>();

/** 地面线高度 */
const GROUND_Y = 320;
/** 击球点（也是抛物线起点） */
const origin = { x: 120, y: 120 };
/** 球网位置与网顶高度 */
const NET_X = 430;
const NET_TOP = 210;
/** 右侧边界（不出界的极限落点） */
const BOUND_X = 560;
/** 两条水平尺寸线的高度，以及尺寸线两端小竖线的半长 */
const L1_Y = 280;
const L2_Y = 300;
const TICK = 8;
/** 过 O、擦网顶、落在边界的抛物线 y = A·x² + B·x + C（由这三点解出，不写死形状） */
const netTop = { x: NET_X, y: NET_TOP };
const bound = { x: BOUND_X, y: GROUND_Y };
const slopeNear = (netTop.y - origin.y) / (netTop.x - origin.x);
const coefA = ((bound.y - origin.y) / (bound.x - origin.x) - slopeNear) / (bound.x - netTop.x);
const coefB = slopeNear - coefA * (origin.x + netTop.x);
const coefC = origin.y - coefA * origin.x * origin.x - coefB * origin.x;
const SAMPLES = 28;
const flightPath = Array.from({ length: SAMPLES + 1 }, (_, i) => {
  const x = origin.x + ((bound.x - origin.x) * i) / SAMPLES;
  const y = coefA * x * x + coefB * x + coefC;
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");
</script>

<template>
  <div class="smash-court">
    <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="击球恰好过网又不出界的题目图">
      <defs>
        <linearGradient id="scCourt" x1="0" y1="320" x2="0" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.34" />
          <stop offset="45%" stop-color="var(--c-velocity)" stop-opacity="0.14" />
          <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.04" />
        </linearGradient>
        <linearGradient id="scPost" x1="420" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-500)" />
          <stop offset="42%" stop-color="var(--c-neutral-200)" />
          <stop offset="100%" stop-color="var(--c-neutral-600)" />
        </linearGradient>
        <linearGradient id="scTape" x1="412" y1="0" x2="448" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-300)" />
          <stop offset="50%" stop-color="#ffffff" />
          <stop offset="100%" stop-color="var(--c-neutral-300)" />
        </linearGradient>
        <pattern id="scNet" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M 0 3 H 6 M 3 0 V 6" fill="none" stroke="var(--c-neutral-300)" stroke-width="0.8" opacity="0.55" />
        </pattern>
        <linearGradient id="scTrail" x1="120" y1="120" x2="560" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-accent-light)" />
          <stop offset="55%" stop-color="var(--c-accent)" />
          <stop offset="100%" stop-color="var(--c-force)" />
        </linearGradient>
        <radialGradient id="scHitGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-force)" stop-opacity="0.55" />
          <stop offset="100%" stop-color="var(--c-force)" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="scBallHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-neutral-50)" stop-opacity="0.5" />
          <stop offset="100%" stop-color="var(--c-neutral-50)" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="scBall" cx="35%" cy="30%" r="78%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="55%" stop-color="var(--c-neutral-200)" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" />
        </radialGradient>
      </defs>

      <!-- 球场地面：场馆色渐变 + 场地边线（常显的题目原图元素） -->
      <rect x="60" :y="GROUND_Y" width="540" height="40" fill="url(#scCourt)" />
      <line x1="60" :y1="GROUND_Y + 10" x2="600" :y2="GROUND_Y + 10" stroke="var(--c-velocity-light)" stroke-width="1.2" opacity="0.38" />
      <line x1="60" :y1="GROUND_Y + 22" x2="600" :y2="GROUND_Y + 22" stroke="var(--c-velocity-light)" stroke-width="1.2" opacity="0.2" />
      <SurfaceHatch :from="{ x: 60, y: GROUND_Y }" :to="{ x: 600, y: GROUND_Y }" side="below" :thickness="13" />

      <!-- 边界标志 -->
      <line :x1="BOUND_X" :y1="GROUND_Y" :x2="BOUND_X" :y2="GROUND_Y - 36" stroke="var(--c-neutral-300)" stroke-width="2.2" />
      <circle :cx="BOUND_X" :cy="GROUND_Y - 36" r="2.6" fill="var(--c-neutral-300)" />

      <!-- 球网立柱：金属渐变 + 网面编织纹 + 白色网带 -->
      <line :x1="NET_X" :y1="GROUND_Y" :x2="NET_X" :y2="NET_TOP - 4" stroke="url(#scPost)" stroke-width="3.4" />
      <rect
        :x="NET_X - 14"
        :y="NET_TOP"
        width="28"
        :height="GROUND_Y - NET_TOP"
        rx="1.5"
        fill="url(#scNet)"
        stroke="color-mix(in srgb, var(--c-text-dim) 75%, transparent)"
        stroke-width="1.5"
      />
      <rect
        class="sc-net-shine"
        :x="NET_X - 9"
        :y="NET_TOP - 6"
        width="18"
        height="10"
        rx="2"
        fill="url(#scTape)"
        stroke="var(--c-neutral-500)"
        stroke-width="0.8"
      />

      <!-- 击球点与初速度 -->
      <CourseArrow :from="origin" :to="{ x: 270, y: 120 }" stroke="var(--c-accent)" :stroke-width="3" />
      <text x="188" y="104" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-accent)">v</text>
      <text x="189" y="108" font-family="KaTeX_Main" font-style="normal" font-size="14" fill="var(--c-accent)">0</text>
      <circle :cx="origin.x" :cy="origin.y" r="15" fill="url(#scBallHalo)" />
      <circle :cx="origin.x" :cy="origin.y" r="5" fill="url(#scBall)" stroke="#ffffff" stroke-width="0.8" />
      <text :x="origin.x - 12" :y="origin.y - 12" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-neutral-200)">
        O
      </text>

      <!-- 水平距离标注：带端线刻度 -->
      <line :x1="origin.x" :y1="L1_Y" :x2="NET_X" :y2="L1_Y" stroke="var(--c-accent)" stroke-width="1.6" />
      <line :x1="origin.x" :y1="L1_Y - TICK" :x2="origin.x" :y2="L1_Y + TICK" stroke="var(--c-accent)" stroke-width="1.6" />
      <line :x1="NET_X" :y1="L1_Y - TICK" :x2="NET_X" :y2="L1_Y + TICK" stroke="var(--c-accent)" stroke-width="1.6" />
      <polygon :points="`${origin.x},${L1_Y - 4} ${origin.x + 8},${L1_Y} ${origin.x},${L1_Y + 4}`" fill="var(--c-accent)" />
      <polygon :points="`${NET_X},${L1_Y - 4} ${NET_X - 8},${L1_Y} ${NET_X},${L1_Y + 4}`" fill="var(--c-accent)" />
      <text x="275" y="268" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-accent)">L</text>
      <text x="276" y="272" font-family="KaTeX_Main" font-style="normal" font-size="14" fill="var(--c-accent)">1</text>
      <line :x1="NET_X" :y1="L2_Y" :x2="BOUND_X" :y2="L2_Y" stroke="var(--c-accent)" stroke-width="1.6" />
      <line :x1="NET_X" :y1="L2_Y - TICK" :x2="NET_X" :y2="L2_Y + TICK" stroke="var(--c-accent)" stroke-width="1.6" />
      <line :x1="BOUND_X" :y1="L2_Y - TICK" :x2="BOUND_X" :y2="L2_Y + TICK" stroke="var(--c-accent)" stroke-width="1.6" />
      <polygon :points="`${NET_X},${L2_Y - 4} ${NET_X + 8},${L2_Y} ${NET_X},${L2_Y + 4}`" fill="var(--c-accent)" />
      <polygon :points="`${BOUND_X},${L2_Y - 4} ${BOUND_X - 8},${L2_Y} ${BOUND_X},${L2_Y + 4}`" fill="var(--c-accent)" />
      <text x="495" y="288" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-accent)">L</text>
      <text x="496" y="292" font-family="KaTeX_Main" font-style="normal" font-size="14" fill="var(--c-accent)">2</text>

      <!-- 分析层：点击后才出现临界轨迹与擦网点 -->
      <g v-if="showAnalysis">
        <path :d="flightPath" fill="none" stroke="var(--c-accent)" stroke-width="10" opacity="0.16" stroke-linecap="round" />
        <path :d="flightPath" fill="none" stroke="url(#scTrail)" stroke-width="2.8" stroke-linecap="round" />
        <circle class="sc-hit" :cx="netTop.x" :cy="netTop.y" r="20" fill="url(#scHitGlow)" />
        <circle :cx="netTop.x" :cy="netTop.y" r="8.5" fill="none" stroke="var(--c-force)" stroke-width="2" />
        <circle :cx="netTop.x" :cy="netTop.y" r="3.4" fill="#fecaca" />
        <circle :cx="bound.x" :cy="bound.y" r="15" fill="url(#scHitGlow)" />
        <circle :cx="bound.x" :cy="bound.y" r="5" fill="var(--c-force)" stroke="#fecaca" stroke-width="1" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.smash-court {
  min-width: 0;
}

.smash-court svg {
  display: block;
  width: 100%;
  height: auto;
}

.sc-net-shine {
  animation: sc-shine 2.8s ease-in-out infinite alternate;
}

.sc-hit {
  animation: sc-shine 2.2s ease-in-out infinite alternate;
}

@keyframes sc-shine {
  from {
    opacity: 0.62;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sc-net-shine,
  .sc-hit {
    animation: none;
  }
}
</style>
