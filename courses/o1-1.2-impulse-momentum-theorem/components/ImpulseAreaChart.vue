<!-- 第 5 页：变力 F-t 图；第 1 击显示细分小段，第 2 击显示总面积，第 3 击显示平均力。 -->
<template>
  <CoordAxes
    :x-range="[0, 1.1]"
    :y-range="[0, 10.5]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'F', unit: 'N' }"
    :ticks="{ x: [], y: [], origin: false }"
    :curves="curves"
    :areas="areas"
    :labels="labels"
    :view="{ width: 620, height: 340 }"
    :step="step"
  />
</template>
<script setup lang="ts">
import type { PointLabel } from "../../../workspace/shared/components/label-text";

const { step = 0 } = defineProps<{ step?: number }>();

/** 碰撞过程里随时间变化的力（定性形状） */
const SHAPE: [number, number][] = [
  [0.08, 0],
  [0.18, 2.4],
  [0.3, 7.4],
  [0.45, 9.2],
  [0.6, 7.6],
  [0.76, 5.8],
  [0.9, 1.6],
  [1, 0],
];

const pulseAt = (x: number): number => {
  for (let i = 0; i < SHAPE.length - 1; i += 1) {
    const [x0, y0] = SHAPE[i];
    const [x1, y1] = SHAPE[i + 1];
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return 0;
};

const curvePoints = Array.from({ length: 121 }, (_, i) => {
  const x = (1.1 * i) / 120;
  return { x, y: pulseAt(x) };
});

/** 第 1 击：把作用过程等分成 16 小段，每段近似看成恒力 */
const strips = Array.from({ length: 16 }, (_, i) => {
  const x0 = 0.08 + ((1 - 0.08) * i) / 16;
  const x1 = 0.08 + ((1 - 0.08) * (i + 1)) / 16;
  return {
    points: [
      { x: x0, y: 0 },
      { x: x0, y: pulseAt(x0) },
      { x: x1, y: pulseAt(x1) },
      { x: x1, y: 0 },
      { x: x0, y: 0 },
    ],
    fill: "var(--c-accent)",
    fillOpacity: 0.12,
    stroke: "var(--c-accent)",
    width: 1.2,
    opacity: 0.9,
    showAt: 1,
  };
});

/** 第 2 击：所有小段面积之和趋近的整块面积 */
const totalArea = [
  {
    points: curvePoints,
    fill: "var(--c-accent)",
    fillOpacity: 0.24,
    stroke: "transparent",
    showAt: 2,
  },
];

/** 曲线下的面积（冲量）与作用时间内的平均力（取接触时间 0.08—1.0） */
let area = 0;
for (let i = 0; i < 400; i += 1) {
  const xa = 0.08 + (0.92 * i) / 400;
  const xb = 0.08 + (0.92 * (i + 1)) / 400;
  area += ((pulseAt(xa) + pulseAt(xb)) / 2) * (xb - xa);
}
const meanForce = area / 0.92;

const curves = [
  { points: curvePoints, color: "var(--c-accent)", width: 3, showAt: 0 },
  {
    points: [
      { x: 0.08, y: meanForce },
      { x: 1, y: meanForce },
    ],
    color: "var(--c-accent-2)",
    width: 2.4,
    dashed: true,
    showAt: 3,
  },
];

const areas = [...strips, ...totalArea];

const labels: PointLabel[] = [
  {
    x: 1.02,
    y: meanForce,
    tex: String.raw`\bar F`,
    anchor: "left",
    dy: -2,
    size: 21,
    color: "var(--c-accent-2)",
    showAt: 3,
  },
];
</script>
