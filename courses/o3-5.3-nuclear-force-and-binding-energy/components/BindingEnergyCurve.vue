<!-- 5.3 P9/P10：比结合能曲线（实测数据折线）—— curve 模式标出 ⁴He / ⁵⁶Fe / ²³⁵U 三点；trend 模式叠加"裂变、聚变都向峰值靠拢"的方向箭头 -->
<script setup lang="ts">
import type { PointLabel } from "../../../workspace/shared/components/label-text";

const { step = 0, mode = "curve" } = defineProps<{
  step?: number;
  mode?: "curve" | "trend";
}>();

interface CurvePoint {
  x: number;
  y: number;
}

/** 实测比结合能（MeV）：横轴质量数 A，纵轴结合能与核子数之比 */
const POINTS: CurvePoint[] = [
  { x: 2, y: 1.11 },
  { x: 3, y: 2.57 },
  { x: 4, y: 7.07 },
  { x: 6, y: 5.33 },
  { x: 7, y: 5.61 },
  { x: 9, y: 6.46 },
  { x: 12, y: 7.68 },
  { x: 14, y: 7.48 },
  { x: 16, y: 7.98 },
  { x: 20, y: 8.03 },
  { x: 24, y: 8.26 },
  { x: 28, y: 8.45 },
  { x: 32, y: 8.49 },
  { x: 40, y: 8.55 },
  { x: 56, y: 8.79 },
  { x: 62, y: 8.79 },
  { x: 84, y: 8.72 },
  { x: 107, y: 8.55 },
  { x: 120, y: 8.5 },
  { x: 140, y: 8.38 },
  { x: 197, y: 7.92 },
  { x: 208, y: 7.87 },
  { x: 235, y: 7.59 },
  { x: 238, y: 7.57 },
];

/** 曲线上的点标注：第一次点击后才出现 */
const labels: PointLabel[] = [
  {
    x: 4,
    y: 7.07,
    tex: String.raw`{}^{4}\text{He}`,
    anchor: "right",
    dx: 2,
    dy: -14,
    size: 16,
    dot: 6,
    dotColor: "var(--c-accent)",
    color: "var(--c-text)",
    halo: true,
    showAt: 1,
  },
  {
    x: 56,
    y: 8.79,
    tex: String.raw`{}^{56}\text{Fe}`,
    anchor: "top",
    dx: 0,
    dy: -2,
    size: 16,
    dot: 6,
    dotColor: "var(--c-accent)",
    color: "var(--c-text)",
    halo: true,
    showAt: 1,
  },
  {
    x: 235,
    y: 7.59,
    tex: String.raw`{}^{235}\text{U}`,
    anchor: "top",
    dx: -6,
    dy: -2,
    size: 16,
    dot: 6,
    dotColor: "var(--c-accent)",
    color: "var(--c-text)",
    halo: true,
    showAt: 1,
  },
];

/** 曲线下的微弱面积与外侧柔光：数据与折线本身保持原样 */
const curves = [
  { points: POINTS, color: "var(--c-accent)", width: 11, opacity: 0.12 },
  { points: POINTS, color: "var(--c-accent)", width: 3.2 },
];
const areas = [
  {
    points: [...POINTS, { x: 238, y: 0 }, { x: 2, y: 0 }],
    fill: "var(--c-accent)",
    fillOpacity: 0.07,
  },
];
</script>

<template>
  <div class="nb-curve">
    <CoordAxes
      :x-range="[0, 270]"
      :y-range="[0, 10.4]"
      :x-axis="{ quantity: 'A' }"
      :y-axis="{ quantity: '比结合能', unit: 'MeV' }"
      :ticks="{ x: [50, 100, 150, 200, 250], y: [2, 4, 6, 8] }"
      :curves="curves"
      :areas="areas"
      :labels="labels"
      :view="{ width: 880, height: 278 }"
      :font-scale="1.1"
      :step="step"
    >
      <template #overlay="{ x, y, px2user }">
        <g v-if="mode === 'trend' && step >= 1">
          <animate
            attributeName="opacity"
            values="0.62;1;0.62"
            dur="3.4s"
            repeatCount="indefinite"
          />
          <CourseArrow
            :from="{ x: x(20), y: y(5.1) }"
            :to="{ x: x(56), y: y(5.1) }"
            stroke="var(--c-physics)"
            :stroke-width="2.4 * px2user"
            :head-size="11 * px2user"
          />
          <!-- 裂变箭头指向 ¹⁴⁴Ba、⁸⁹Kr 两个典型裂变产物的质量数 -->
          <CourseArrow
            :from="{ x: x(235), y: y(6.4) }"
            :to="{ x: x(144), y: y(6.4) }"
            stroke="var(--c-accent-2)"
            :stroke-width="2.4 * px2user"
            :head-size="11 * px2user"
          />
          <CourseArrow
            :from="{ x: x(235), y: y(4.4) }"
            :to="{ x: x(89), y: y(4.4) }"
            stroke="var(--c-accent-2)"
            :stroke-width="2.4 * px2user"
            :head-size="11 * px2user"
          />
          <text
            :x="x(38)"
            :y="y(3.9)"
            text-anchor="middle"
            :font-size="14 * px2user"
            font-family="KaTeX_Main, ui-sans-serif, system-ui"
            fill="var(--c-physics)"
          >
            聚变
          </text>
          <text
            :x="x(164)"
            :y="y(3.3)"
            text-anchor="middle"
            :font-size="14 * px2user"
            font-family="KaTeX_Main, ui-sans-serif, system-ui"
            fill="var(--c-accent-2)"
          >
            裂变
          </text>
        </g>
      </template>
    </CoordAxes>
  </div>
</template>

<style scoped>
.nb-curve {
  width: 100%;
  min-width: 0;
}
</style>
