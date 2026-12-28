<script setup lang="ts">
// 用于第 21 页（例题：跳水运动员头部轨迹上的速度方向，教材 §5.1 第 1 题）：
// 跳台很高，头部轨迹是一条"打着圈儿"的曲线（不是抛物线）——
// 这样的轨迹上才会出现**速度正好竖直向下**和**正好竖直向上**的位置。
// 题目图常显（虚线轨迹 + 入水处的速度 v + 轨迹上 5 个点）；
// 点击后先标出"与 v 同向"的点（切线竖直向下），再标出"与 v 反向"的点（切线竖直向上）。
// 轨迹由 6 段三次贝塞尔拼成，每个标点处的切线与"是否竖直"都由曲线本身算出（不写死）。
import { computed } from "vue";

interface Point {
  x: number;
  y: number;
}
interface Cubic {
  start: Point;
  control1: Point;
  control2: Point;
  end: Point;
}

const { step = 0 } = defineProps<{ step?: number }>();

// ① 从跳台边缘向上、向右起弧 → ② 圈的右上段 → ③ 圈右侧（竖直向下）→
// ④ 圈底（水平向左）→ ⑤ 圈左侧（竖直向上）→ ⑥ 出圈后竖直落入水中
const SEGS: Cubic[] = [
  { start: { x: 168, y: 96 }, control1: { x: 200, y: 80 }, control2: { x: 232, y: 108 }, end: { x: 270, y: 108 } },
  { start: { x: 270, y: 108 }, control1: { x: 320, y: 108 }, control2: { x: 362, y: 131 }, end: { x: 362, y: 178 } },
  { start: { x: 362, y: 178 }, control1: { x: 362, y: 225 }, control2: { x: 335, y: 240 }, end: { x: 300, y: 240 } },
  { start: { x: 300, y: 240 }, control1: { x: 265, y: 240 }, control2: { x: 238, y: 215 }, end: { x: 238, y: 178 } },
  { start: { x: 238, y: 178 }, control1: { x: 238, y: 140 }, control2: { x: 230, y: 104 }, end: { x: 275, y: 112 } },
  { start: { x: 275, y: 112 }, control1: { x: 319, y: 120 }, control2: { x: 415, y: 236 }, end: { x: 420, y: 350 } },
];

const bezier = (segment: Cubic, t: number): Point => {
  const invT = 1 - t;
  return {
    x: invT * invT * invT * segment.start.x + 3 * invT * invT * t * segment.control1.x + 3 * invT * t * t * segment.control2.x + t * t * t * segment.end.x,
    y: invT * invT * invT * segment.start.y + 3 * invT * invT * t * segment.control1.y + 3 * invT * t * t * segment.control2.y + t * t * t * segment.end.y,
  };
};

const bezierDerivative = (segment: Cubic, t: number): Point => {
  const invT = 1 - t;
  return {
    x:
      3 * invT * invT * (segment.control1.x - segment.start.x) +
      6 * invT * t * (segment.control2.x - segment.control1.x) +
      3 * t * t * (segment.end.x - segment.control2.x),
    y:
      3 * invT * invT * (segment.control1.y - segment.start.y) +
      6 * invT * t * (segment.control2.y - segment.control1.y) +
      3 * t * t * (segment.end.y - segment.control2.y),
  };
};

const unit = (point: Point): Point => {
  const len = Math.hypot(point.x, point.y) || 1;
  return { x: point.x / len, y: point.y / len };
};

/** 轨迹上的 5 个待判断位置；偏移量让编号各自摆在外侧，互不遮挡 */
const MARKS: { seg: number; t: number; off: Point }[] = [
  { seg: 0, t: 0.45, off: { x: -26, y: -14 } },
  { seg: 1, t: 0.55, off: { x: -10, y: -26 } },
  { seg: 1, t: 1, off: { x: 24, y: -6 } },
  { seg: 2, t: 1, off: { x: -8, y: 32 } },
  { seg: 3, t: 1, off: { x: -32, y: 10 } },
];

const marks = computed(() =>
  MARKS.map((m, index) => {
    const seg = SEGS[m.seg];
    const point = bezier(seg, m.t);
    const unitDir = unit(bezierDerivative(seg, m.t));
    return {
      order: index + 1,
      point,
      label: { x: point.x + m.off.x, y: point.y + m.off.y },
      vertical: Math.abs(unitDir.y) > 0.9,
      down: unitDir.y > 0,
      tip: { x: point.x + unitDir.x * 62, y: point.y + unitDir.y * 62 },
    };
  }),
);

/** 切线竖直向下的位置（速度方向与入水时相同） */
const sameMarks = computed(() => marks.value.filter((m) => m.vertical && m.down));
/** 切线竖直向上的位置（速度方向与入水时相反） */
const oppositeMarks = computed(() => marks.value.filter((m) => m.vertical && !m.down));

const waterY = 350;
const entry: Point = { x: 420, y: waterY };
const vTip: Point = { x: 420, y: 412 };

const path = SEGS.map(
  (segment) =>
    `M ${segment.start.x} ${segment.start.y} C ${segment.control1.x} ${segment.control1.y} ${segment.control2.x} ${segment.control2.y} ${segment.end.x} ${segment.end.y}`,
).join(" ");
</script>

<template>
  <svg viewBox="0 0 620 420" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="跳水运动员头部轨迹：标出与入水速度同向和反向的位置">
    <defs>
      <!-- 池水：靠近水面处亮、向下渐深 -->
      <linearGradient id="diveWater" x1="0" y1="350" x2="0" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.34" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.06" />
      </linearGradient>
      <!-- 跳台台面：金属拉丝渐变 -->
      <linearGradient id="diveDeck" x1="40" y1="96" x2="40" y2="112" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </linearGradient>
      <!-- 轨迹：由起跳处的暖金过渡到轨迹的青色 -->
      <linearGradient id="diveTrail" x1="168" y1="96" x2="420" y2="350" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="45%" stop-color="var(--c-physics)" />
        <stop offset="100%" stop-color="var(--c-velocity-light)" />
      </linearGradient>
      <radialGradient id="diveSplash" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85" />
        <stop offset="45%" stop-color="var(--c-velocity-light)" stop-opacity="0.5" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- 池水实体（水面以下）与水纹 -->
    <rect x="60" :y="waterY" width="546" height="62" fill="url(#diveWater)" />
    <g class="ripple-lines" fill="none" stroke="var(--c-velocity-light)" stroke-width="1.6" stroke-linecap="round">
      <path d="M 76 372 q 14 -6 28 0 t 28 0 t 28 0" opacity="0.34" />
      <path d="M 250 388 q 16 -6 32 0 t 32 0 t 32 0" opacity="0.26" />
      <path d="M 470 374 q 14 -6 28 0 t 28 0 t 28 0" opacity="0.34" />
    </g>

    <!-- 跳台：立柱 + 台面（金属渐变、上沿高光） -->
    <rect x="66" y="112" width="13" height="238" fill="var(--c-neutral-700)" opacity="0.55" />
    <rect x="128" y="112" width="13" height="238" fill="var(--c-neutral-700)" opacity="0.55" />
    <circle cx="72.5" cy="292" r="4" fill="var(--c-neutral-600)" opacity="0.8" />
    <circle cx="134.5" cy="292" r="4" fill="var(--c-neutral-600)" opacity="0.8" />
    <rect x="40" y="96" width="112" height="16" rx="4" fill="url(#diveDeck)" stroke="var(--c-neutral-300)" stroke-width="1.6" />
    <line x1="46" y1="100" x2="146" y2="100" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.55" />
    <text x="44" y="84" font-family="KaTeX_Main" font-size="24" fill="var(--c-neutral-200)">跳台</text>

    <!-- 水面线与入水点波纹 -->
    <line x1="60" :y1="waterY" x2="606" :y2="waterY" stroke="var(--c-velocity-light)" stroke-width="2.4" opacity="0.75" />
    <ellipse class="splash-glow" :cx="entry.x" :cy="waterY" rx="34" ry="9" fill="url(#diveSplash)" />
    <ellipse class="splash-ring" :cx="entry.x" :cy="waterY" rx="16" ry="4" fill="none" stroke="var(--c-velocity-light)" stroke-width="1.8" />
    <text x="604" y="342" font-family="KaTeX_Main" font-size="24" fill="var(--c-velocity-light)" text-anchor="end">水面</text>

    <!-- 轨迹：外发光 + 渐变虚线 + 流动亮段 -->
    <path :d="path" fill="none" stroke="var(--c-physics)" stroke-width="12" opacity="0.12" stroke-linecap="round" />
    <path :d="path" fill="none" stroke="url(#diveTrail)" stroke-width="3.6" stroke-dasharray="11 8" stroke-linecap="round" />
    <path class="trail-flow" :d="path" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-dasharray="3 16" stroke-linecap="round" opacity="0.8" />

    <!-- 起跳点光点 -->
    <circle cx="168" cy="96" r="4" fill="var(--c-accent-light)" />
    <circle cx="168" cy="96" r="9" fill="var(--c-accent)" opacity="0.2" />

    <!-- 入水速度 v -->
    <line x1="420" y1="362" x2="420" y2="404" stroke="var(--c-velocity)" stroke-width="13" opacity="0.2" stroke-linecap="round" />
    <CourseArrow :from="entry" :to="vTip" stroke="var(--c-velocity-light)" stroke-width="3.6" label="v" :label-dx="22" :label-dy="-6" />

    <!-- 轨迹上 5 个待判断位置（发光点 + 圆形编号徽标） -->
    <g v-for="m in marks" :key="m.order">
      <circle :cx="m.point.x" :cy="m.point.y" r="13" fill="var(--c-physics)" opacity="0.16" />
      <circle :cx="m.point.x" :cy="m.point.y" r="6" fill="var(--c-neutral-50)" stroke="var(--c-physics)" stroke-width="2" />
      <circle :cx="m.label.x" :cy="m.label.y - 8" r="14" fill="var(--c-surface-solid)" stroke="var(--c-neutral-500)" stroke-width="1.6" />
      <text
        :x="m.label.x"
        :y="m.label.y - 8"
        font-family="KaTeX_Main"
        font-size="21"
        font-weight="700"
        fill="var(--c-neutral-50)"
        text-anchor="middle"
        dominant-baseline="central"
      >
        {{ m.order }}
      </text>
    </g>
    <g v-if="step >= 1">
      <g v-for="m in sameMarks" :key="`same-${m.order}`">
        <CourseArrow :from="m.point" :to="m.tip" stroke="var(--c-velocity-light)" stroke-width="3.2" />
        <text
          :x="m.point.x + 26"
          :y="m.point.y - 34"
          font-family="KaTeX_Main"
          font-size="24"
          fill="var(--c-velocity-light)"
          stroke="var(--c-bg-soft)"
          stroke-width="4"
          paint-order="stroke"
        >
          与 v 同向
        </text>
      </g>
    </g>
    <g v-if="step >= 2">
      <g v-for="m in oppositeMarks" :key="`opp-${m.order}`">
        <CourseArrow :from="m.point" :to="m.tip" stroke="var(--c-accent)" stroke-width="3.2" />
        <text
          :x="m.point.x - 108"
          :y="m.point.y - 16"
          font-family="KaTeX_Main"
          font-size="24"
          fill="var(--c-accent-light)"
          stroke="var(--c-bg-soft)"
          stroke-width="4"
          paint-order="stroke"
        >
          与 v 反向
        </text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.trail-flow {
  animation: dive-flow 2.4s linear infinite;
}

@keyframes dive-flow {
  from {
    stroke-dashoffset: 19;
  }

  to {
    stroke-dashoffset: -19;
  }
}

.splash-glow {
  animation: splash-glow 2.6s ease-in-out infinite;
}

@keyframes splash-glow {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

.splash-ring {
  animation: splash-ring 2.6s ease-in-out infinite;
}

@keyframes splash-ring {
  0% {
    opacity: 0.9;
    rx: 8px;
  }

  70%,
  100% {
    opacity: 0;
    rx: 34px;
  }
}

.ripple-lines path {
  animation: ripple-drift 3.2s ease-in-out infinite;
}

.ripple-lines path:nth-child(2) {
  animation-delay: -1.2s;
}

@keyframes ripple-drift {
  0%,
  100% {
    transform: translateX(0);
  }

  50% {
    transform: translateX(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .trail-flow,
  .splash-glow,
  .splash-ring,
  .ripple-lines path {
    animation: none;
  }
}
</style>
