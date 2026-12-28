<!--
  选必2 1.x《复合场中的配速法与摆线运动》引入页的复合场配图。
  一片垂直纸面向里的匀强磁场（裸 × 平铺阵列，不加图例）里，一个带正电小球由静止释放，轨迹被拉成摆线。
  · 常显（题目图）：磁场 × 阵列、释放处的小球（+q, m）、释放点正下方竖直向下的 g 指示箭头；
  · reveal 打开（点击步）后小球沿摆线走 1.5 个周期：到轨迹末端淡出消失 → 静置约 1 s → 回到释放点重走；
  · 点一下图可以从静止重新开始（reveal 未开时点图不动，保持干净题目图）。
  轨迹用解析式 x = R(θ − sinθ)、y = −R(1 − cosθ)（θ = ωt）逐点算出，不是照着样子描的：
  世界坐标取 R = 1、画布 78 单位 = 1R（y 向上），映射见 toX / toY。
  动画：θ 由 rAF 按 dt 累加（ω = 2.2 rad/s），一轮走 LAPS = 1.5 个周期（θ: 0 → 3π，用时 3π / ω ≈ 4.3 s）；
  球在最后 0.3 s 淡出（"走到轨迹边缘消失"），再静置 HOLD = 1 s，然后 clock 回绕到 0
  —— 球回到释放点、轨迹从头再长一遍，一轮 ≈ 5.3 s，如此无限循环，永不跑出画布。
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from "vue";

const uid = useId().replaceAll(":", "");

const { reveal = false } = defineProps<{
  /** 点击步到了才画出真实轨迹；第 2 页只要干净题目图时传 false */
  reveal?: boolean;
}>();

/** 画布（viewBox 用户单位）：世界窗口 x∈[-0.4, 9.6]、y∈[-2.5, 0.5]；1.5 个摆线周期正好铺满 */
const W = 780;
const H = 235;
const K = 78;
const X0 = -0.4;
const Y0 = 0.5;
const toX = (x: number): number => (x - X0) * K;
const toY = (y: number): number => (Y0 - y) * K;

/**
 * 摆线参数方程（R = 1）
 *
 * @param theta - 摆线参数角（弧度）
 * @returns 该角度对应的世界坐标（y 向下为负）
 */
const pointAt = (theta: number): { x: number; y: number } => ({
  x: theta - Math.sin(theta),
  y: -(1 - Math.cos(theta)),
});

/** 释放点（画布坐标）：小球静止释放的位置；g 箭头就摆在它正下方，避开小球向右下的轨迹 */
const START = { x: toX(0), y: toY(0) };

/** 角速度：θ = ωt，走完一个摆线周期（θ 增加 2π）用时 2π / ω ≈ 2.9 s */
const OMEGA = 2.2;
const TAU = 2 * Math.PI;
/** 一轮走的周期数：1.5 个周期（θ: 0 → 3π），轨迹正好铺满整块画布 */
const LAPS = 1.5;
/** 采样点数固定：无论循环多少轮，路径长度都不变 */
const SAMPLES = 260;

/** 一轮的时间轴：先沿摆线走完 1.5 个周期 → 在末端淡出消失 → 静置约 1 s → 回到起点重来 */
const TRAVEL = (TAU * LAPS) / OMEGA;
/** 末端淡出时长：最后 0.3 s 里透明度降到 0，球是"走到轨迹边缘消失"而不是硬停在边上 */
const FADE = 0.3;
/** 消失后的静置时间：留约 1 s 让学生看清"这一轮结束了" */
const HOLD = 1;
/** 一轮总时长；clock 到时回绕到 0，动画就此无限循环 */
const CYCLE = TRAVEL + HOLD;

/** 本轮已走过的时间（0 ≤ clock < CYCLE），回绕到 0 即代表重新开始 */
const clock = ref(0);
/** 本轮的相位 θ（0 → 3π）：球的位置与轨迹都按它算，保证球始终踩在同一条真实摆线上 */
const theta = computed(() => Math.min(clock.value, TRAVEL) * OMEGA);

/** 轨迹只取 [0, θ] 这一段（最多 1.5 个周期），所以路径永远不会越画越长 */
const pathD = computed(() => {
  const last = theta.value;
  let d = "";

  for (let i = 0; i <= SAMPLES; i++) {
    const p = pointAt((last * i) / SAMPLES);

    d += `${i === 0 ? "M" : "L"} ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)} `;
  }

  return d.trim();
});

const showPath = computed(() => reveal === true);
/** 小球的不透明度：最后 FADE 秒淡出到 0，静置期间保持 0（"消失不见"），回绕后立刻恢复 1 */
const ballOpacity = computed(() => {
  const remain = TRAVEL - clock.value;

  return remain <= 0 ? 0 : Math.min(1, remain / FADE);
});
/** 小球位置：始终落在轨迹上（同一时刻同一点）；reveal 未开时停在释放点 */
const ball = computed(() => {
  const p = pointAt(theta.value);

  return showPath.value ? { x: toX(p.x), y: toY(p.y) } : { x: START.x, y: START.y };
});
/** 小球身后的三枚渐隐光点：同样取自解析轨迹上稍早的相位，只做运动拖尾，不改变小球位置 */
const trail = computed(() =>
  [0.08, 0.16, 0.24].map((d) => {
    const p = pointAt(Math.max(0, theta.value - d));

    return { x: toX(p.x), y: toY(p.y), d };
  }),
);

let raf = 0;
let prev = 0;
const tick = (now: number): void => {
  // 标签页切回来时 dt 会很大，钳一下，免得一帧跳过半个周期
  const dt = prev === 0 ? 0 : Math.min(0.05, (now - prev) / 1000);

  prev = now;
  // clock 走到一轮末尾就回绕到 0：球回到释放点、轨迹重新长出来，一轮接一轮永不停
  clock.value = (clock.value + dt) % CYCLE;
  raf = requestAnimationFrame(tick);
};

/** 从静止（释放点）重新开始，此后一轮接一轮地循环下去 */
const start = (): void => {
  if (!reveal) return;
  cancelAnimationFrame(raf);
  clock.value = 0;
  prev = 0;
  raf = requestAnimationFrame(tick);
};
/** 退出这一步 / 组件卸载：停下并复位到释放点 */
const stop = (): void => {
  cancelAnimationFrame(raf);
  prev = 0;
  clock.value = 0;
};

// 点击步到了就自动从静止开始，之后一直循环；点图可以让它重新从静止开始
watch(
  () => reveal,
  (value) => (value ? start() : stop()),
  { immediate: true },
);

onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div class="fig-release">
    <svg
      :viewBox="`0 0 ${W} ${H}`"
      class="fig-svg"
      @click="start"
      role="img"
      aria-label="带正电小球在匀强磁场中由静止释放后的摆线轨迹"
    >
      <defs>
        <linearGradient :id="`rl-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#16233f" />
          <stop offset="55%" stop-color="var(--c-bg-soft)" />
          <stop offset="100%" stop-color="#0a1122" />
        </linearGradient>
        <radialGradient :id="`rl-${uid}-warm`" cx="12%" cy="18%" r="58%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.13" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
        </radialGradient>
        <linearGradient :id="`rl-${uid}-trail`" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f59e0b" />
          <stop offset="55%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#fef3c7" />
        </linearGradient>
        <radialGradient :id="`rl-${uid}-ball`" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stop-color="#fecaca" />
          <stop offset="45%" stop-color="#f87171" />
          <stop offset="100%" stop-color="#991b1b" />
        </radialGradient>
        <radialGradient :id="`rl-${uid}-ballHalo`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-force)" stop-opacity="0.5" />
          <stop offset="100%" stop-color="var(--c-force)" stop-opacity="0" />
        </radialGradient>
        <filter
          :id="`rl-${uid}-gold`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="780"
          height="235"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3.2"
            flood-color="var(--c-accent)"
            flood-opacity="0.6"
          />
        </filter>
        <filter
          :id="`rl-${uid}-red`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="780"
          height="235"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.6"
            flood-color="var(--c-force)"
            flood-opacity="0.55"
          />
        </filter>
      </defs>
      <rect
        x="1"
        y="1"
        width="778"
        height="233"
        rx="22"
        :fill="`url(#rl-${uid}-bg)`"
        stroke="var(--c-border)"
        stroke-width="1.2"
      />
      <rect x="1" y="1" width="778" height="233" rx="22" :fill="`url(#rl-${uid}-warm)`" />
      <!-- 匀强磁场：裸 × 平铺（不带圈、不加图例），只当背景点缀 —— 让学生看出"整个空间都有向里的磁场"即可，
           × 要小、要淡，绝不能盖过摆线轨迹；size 6.5 ≈ 原尺寸 9 的 72%，线宽同比收细 -->
      <FieldDots
        :x="13"
        :y="13"
        :cols="14"
        :rows="5"
        :spacing="52"
        :size="6.5"
        :line-width="2"
        :opacity="0.8"
        color="var(--c-field)"
        dir="in"
      />
      <!-- 释放点正下方的 g（中性色，不占用速度蓝/力红）：小球向右下运动，箭头摆在起点正下方的空档里 -->
      <g
        font-size="19"
        :style="{ stroke: 'var(--c-bg)', 'stroke-width': 3.2, 'paint-order': 'stroke' }"
      >
        <CourseArrow
          :from="{ x: START.x, y: 72 }"
          :to="{ x: START.x, y: 132 }"
          stroke="var(--c-text)"
          :stroke-width="2.8"
          :head-size="11"
        />
        <text
          :x="START.x + 12"
          y="111"
          text-anchor="middle"
          fill="var(--c-text)"
          font-family="KaTeX_Math, serif"
          font-style="italic"
        >
          g
        </text>
      </g>
      <template v-if="showPath">
        <path
          :d="pathD"
          fill="none"
          stroke="var(--c-accent)"
          stroke-opacity="0.15"
          :stroke-width="14"
          stroke-linecap="round"
        />
        <path
          :d="pathD"
          fill="none"
          stroke="#fbbf24"
          stroke-opacity="0.3"
          :stroke-width="7"
          stroke-linecap="round"
        />
        <path
          :d="pathD"
          fill="none"
          :stroke="`url(#rl-${uid}-trail)`"
          :stroke-width="3.8"
          stroke-linecap="round"
          :filter="`url(#rl-${uid}-gold)`"
        />
        <circle
          v-for="t in trail"
          :key="t.d"
          :cx="t.x"
          :cy="t.y"
          :r="5.4 - t.d * 8"
          fill="#fde68a"
          :opacity="ballOpacity * (0.55 - t.d)"
        />
      </template>
      <!-- 小球（带 +q, m 标签）：走到轨迹末端时整组淡出，实现"在边缘消失不见" -->
      <g :style="{ opacity: ballOpacity }">
        <circle :cx="ball.x" :cy="ball.y" r="30" :fill="`url(#rl-${uid}-ballHalo)`" />
        <circle
          class="rl-halo"
          :cx="ball.x"
          :cy="ball.y"
          r="15"
          fill="none"
          stroke="var(--c-force)"
          stroke-opacity="0.6"
          :stroke-width="1.8"
        />
        <circle
          :cx="ball.x"
          :cy="ball.y"
          r="11"
          :fill="`url(#rl-${uid}-ball)`"
          stroke="#fecaca"
          :stroke-width="1.6"
          :filter="`url(#rl-${uid}-red)`"
        />
        <path
          :d="`M ${ball.x - 5.5} ${ball.y} H ${ball.x + 5.5} M ${ball.x} ${ball.y - 5.5} V ${ball.y + 5.5}`"
          stroke="#fff7ed"
          :stroke-width="2.8"
          stroke-linecap="round"
        />
        <text
          :x="ball.x + 18"
          :y="ball.y + 7"
          font-size="19"
          fill="var(--c-text)"
          :style="{ stroke: 'var(--c-bg)', 'stroke-width': 3.2, 'paint-order': 'stroke' }"
        >
          <tspan font-family="KaTeX_Main">+</tspan>
          <tspan font-family="KaTeX_Math" font-style="italic">q</tspan>
          <tspan font-family="KaTeX_Main">,</tspan>
          <tspan font-family="KaTeX_Math" font-style="italic">m</tspan>
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
/* 释放后的摆线图：宽度上限交给共享的 .fig-svg（本课 style.css）读 --fig-max
   —— 第 13 页上方还有设问、下方还有两行结论，700px（渲染高 ≈ 211px）避免第 3 步被顶出画布 */
.fig-release {
  --fig-max: 700px;
  width: 100%;
}

.fig-release .fig-svg {
  cursor: pointer;
}

.rl-halo {
  transform-origin: center;
  transform-box: fill-box;
  animation: rl-halo 1.6s ease-out infinite;
}

@keyframes rl-halo {
  0% {
    opacity: 0.8;
    transform: scale(0.75);
  }

  100% {
    opacity: 0;
    transform: scale(1.8);
  }
}
</style>
