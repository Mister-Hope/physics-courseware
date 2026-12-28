<script setup lang="ts">
import { computed } from "vue";

/**
 * 第 7 页「长度收缩的方向」辨析图：同一个正方形（边长 l₀），速度**大小都是 0.6c**，方向分别向右 / 向上 / 斜向右上， 第 4 格画出常见误解「整体缩小」并打 ✗。
 *
 * 真实公式：设运动方向的单位矢量 n̂，则只把沿 n̂ 的分量压到 1/γ（γ = 1/√(1−(v/c)²)），垂直于 n̂ 的分量不变： r' = r − (1 − 1/γ)(r·n̂) n̂
 * β = 0.6 ⇒ γ = 1.25、1/γ = 0.8。于是：向右 → 横向压扁；向上 → 纵向压扁；斜向 → 沿斜向压扁成菱形。 「整体缩小」则是各边都乘 0.8 的相似形（面积 0.64
 * 倍），与相对论结果（面积 1/γ = 0.8 倍）不同。
 */

/** 三个方向都用同一个速度大小 0.6c（只改方向，便于对照） */
const BETA = 0.6;
const GAMMA = 1 / Math.sqrt(1 - BETA ** 2);
/** 沿运动方向压到 1/γ 倍 */
const FACTOR = 1 / GAMMA;

/** 点击后才画出收缩后的形状（先让学生自己判断） */
const { showResult = false } = defineProps<{ showResult?: boolean }>();

interface Point {
  x: number;
  y: number;
}

/** 正方形半边长、图心（viewBox 用户单位） */
const HALF = 32;
const CX = 65;
const CY = 65;

/** 三个方向：向右、向上、斜向右上（45°） */
const DIRECTIONS = [
  { deg: 0, cap: "向右" },
  { deg: 90, cap: "向上" },
  { deg: 45, cap: "斜向右上" },
] as const;

/** 正方形四角（相对中心） */
const corners: Point[] = [
  { x: -HALF, y: -HALF },
  { x: HALF, y: -HALF },
  { x: HALF, y: HALF },
  { x: -HALF, y: HALF },
];

/**
 * 把一个"相对中心"的点按运动方向做长度收缩
 *
 * @param point - 相对正方形中心的点
 * @param deg - 运动方向（度；屏幕坐标下 0° 向右、90° 向上）
 * @returns 收缩后相对中心的点
 */
const contract = (point: Point, deg: number): Point => {
  const rad = (deg * Math.PI) / 180;
  const n = { x: Math.cos(rad), y: -Math.sin(rad) };
  const along = point.x * n.x + point.y * n.y;
  const shrink = 1 - FACTOR;

  return { x: point.x - shrink * along * n.x, y: point.y - shrink * along * n.y };
};

/**
 * 画多边形的 `points` 串
 *
 * @param deg - 运动方向（度）
 * @param scale - 整体缩放（1 = 原正方形）
 * @returns `x,y x,y …`（绝对坐标）
 */
const polygon = (deg: number, scale = 1): string =>
  corners
    .map((point) => {
      const out = contract({ x: point.x * scale, y: point.y * scale }, deg);

      return `${(CX + out.x).toFixed(1)},${(CY + out.y).toFixed(1)}`;
    })
    .join(" ");

/** 原正方形（四格常显的虚线） */
const OUTLINE = corners.map((point) => `${CX + point.x},${CY + point.y}`).join(" ");

/** 三个方向收缩后的形状 */
const SHAPES = computed(() =>
  DIRECTIONS.map((item) => ({ cap: item.cap, points: polygon(item.deg) })),
);

/** 误解「整体缩小」：各边都乘 0.8 的相似形 */
const WRONG = polygon(0, FACTOR);

/** 速度箭头的两端与标签位置（每格一套，viewBox 130×130） */
const ARROWS = [
  { from: { x: 36, y: 20 }, to: { x: 94, y: 20 }, label: { x: 65, y: 12 } },
  { from: { x: 18, y: 96 }, to: { x: 18, y: 38 }, label: { x: 18, y: 30 } },
  { from: { x: 16, y: 116 }, to: { x: 44, y: 88 }, label: { x: 22, y: 126 } },
] as const;
</script>

<template>
  <div class="sl">
    <div class="sl-grid">
      <div v-for="(item, index) in SHAPES" :key="item.cap" class="sl-cell">
        <div class="sl-cap">{{ item.cap }} <Latex tex="0.6c" /></div>
        <svg
          class="sl-svg"
          viewBox="0 0 130 130"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          :aria-label="`正方形以 0.6c ${item.cap}运动时的长度收缩`"
        >
          <defs>
            <linearGradient :id="`sl-bg-${index}`" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#162b4d" />
              <stop offset="58%" stop-color="#0c1a33" />
              <stop offset="100%" stop-color="#07101f" />
            </linearGradient>
            <linearGradient :id="`sl-fill-${index}`" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fde68a" stop-opacity="0.42" />
              <stop offset="55%" stop-color="#f59e0b" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#b45309" stop-opacity="0.24" />
            </linearGradient>
            <linearGradient :id="`sl-sheen-${index}`" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12" />
              <stop offset="42%" stop-color="#ffffff" stop-opacity="0" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="128" height="128" rx="20" :fill="`url(#sl-bg-${index})`" />
          <rect x="1" y="1" width="128" height="128" rx="20" :fill="`url(#sl-sheen-${index})`" />
          <rect
            x="1"
            y="1"
            width="128"
            height="128"
            rx="20"
            fill="none"
            stroke="#60a5fa"
            stroke-opacity="0.3"
            stroke-width="1.25"
          />
          <g
            stroke="#93c5fd"
            stroke-opacity="0.13"
            stroke-width="1"
            stroke-dasharray="2 5"
            stroke-linecap="round"
          >
            <line x1="24" y1="65" x2="106" y2="65" />
            <line x1="65" y1="24" x2="65" y2="106" />
          </g>
          <polygon
            :points="OUTLINE"
            fill="rgb(148 163 184 / 6%)"
            stroke="#94a3b8"
            stroke-opacity="0.8"
            stroke-width="1.7"
            stroke-dasharray="6 5"
            stroke-linejoin="round"
          />
          <polygon
            v-if="showResult"
            class="sl-result"
            :points="item.points"
            :fill="`url(#sl-fill-${index})`"
            stroke="#fbbf24"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <g class="sl-arrow">
            <CourseArrow
              :from="ARROWS[index].from"
              :to="ARROWS[index].to"
              stroke="#2dd4bf"
              stroke-width="2.8"
            />
          </g>
          <text
            :x="ARROWS[index].label.x"
            :y="ARROWS[index].label.y"
            fill="#5eead4"
            stroke="#07101f"
            stroke-width="4"
            paint-order="stroke"
            stroke-linejoin="round"
            font-size="15.5"
            font-weight="600"
            font-family="KaTeX_Math"
            font-style="italic"
            text-anchor="middle"
          >
            v
          </text>
        </svg>
      </div>

      <div class="sl-cell sl-cell-wrong">
        <div class="sl-cap">整体缩小？</div>
        <svg
          class="sl-svg"
          viewBox="0 0 130 130"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="误解：以为正方形各边都等比缩小"
        >
          <defs>
            <linearGradient id="sl-bg-w" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#162b4d" />
              <stop offset="58%" stop-color="#0c1a33" />
              <stop offset="100%" stop-color="#07101f" />
            </linearGradient>
            <linearGradient id="sl-fill-w" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fca5a5" stop-opacity="0.4" />
              <stop offset="55%" stop-color="#ef4444" stop-opacity="0.26" />
              <stop offset="100%" stop-color="#991b1b" stop-opacity="0.22" />
            </linearGradient>
            <linearGradient id="sl-sheen-w" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12" />
              <stop offset="42%" stop-color="#ffffff" stop-opacity="0" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="128" height="128" rx="20" fill="url(#sl-bg-w)" />
          <rect x="1" y="1" width="128" height="128" rx="20" fill="url(#sl-sheen-w)" />
          <rect
            x="1"
            y="1"
            width="128"
            height="128"
            rx="20"
            fill="none"
            stroke="#60a5fa"
            stroke-opacity="0.3"
            stroke-width="1.25"
          />
          <g
            stroke="#93c5fd"
            stroke-opacity="0.13"
            stroke-width="1"
            stroke-dasharray="2 5"
            stroke-linecap="round"
          >
            <line x1="24" y1="65" x2="106" y2="65" />
            <line x1="65" y1="24" x2="65" y2="106" />
          </g>
          <polygon
            :points="OUTLINE"
            fill="rgb(148 163 184 / 6%)"
            stroke="#94a3b8"
            stroke-opacity="0.8"
            stroke-width="1.7"
            stroke-dasharray="6 5"
            stroke-linejoin="round"
          />
          <polygon
            v-if="showResult"
            class="sl-result sl-result-wrong"
            :points="WRONG"
            fill="url(#sl-fill-w)"
            stroke="#f87171"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <g v-if="showResult" class="sl-cross">
            <circle
              cx="110"
              cy="27"
              r="14.5"
              fill="#450a0a"
              fill-opacity="0.82"
              stroke="#f87171"
              stroke-width="1.4"
            />
            <g stroke="#fca5a5" stroke-width="3.2" stroke-linecap="round">
              <line x1="105.3" y1="22.3" x2="114.7" y2="31.7" />
              <line x1="114.7" y1="22.3" x2="105.3" y2="31.7" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sl {
  width: 100%;
  min-width: 0;
}

.sl-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.85rem;
}

.sl-cell {
  min-width: 0;
  text-align: center;
}

.sl-cap {
  margin-bottom: 0.14rem;

  color: #cbd5e1;

  font-weight: 700;
  font-size: 0.85rem;
  white-space: nowrap;
}

.sl-svg {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 8px 14px rgb(2 6 23 / 42%));
}

.sl-result {
  transform-origin: center;
  transform-box: fill-box;
  animation: sl-materialize 0.32s ease-out both;
}

.sl-result-wrong {
  filter: drop-shadow(0 0 6px rgb(248 113 113 / 38%));
}

.sl-arrow {
  filter: drop-shadow(0 0 4px rgb(45 212 191 / 55%));
}

.sl-cross {
  filter: drop-shadow(0 0 5px rgb(248 113 113 / 48%));
}

@keyframes sl-materialize {
  from {
    opacity: 0;
    transform: scale(0.92);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sl-result {
    animation: none;
  }
}
</style>
