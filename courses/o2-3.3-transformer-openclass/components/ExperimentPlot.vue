<script setup lang="ts">
import { computed } from "vue";

import type { PointLabel } from "../../../workspace/shared/components/label-text";
import { experimentRows } from "./experimentData";

const { step = 0 } = defineProps<{ step?: number }>();

const CIRCLE_NUMBERS = ["①", "②", "③", "④", "⑤", "⑥"];
const ANCHORS = [
  "top-right",
  "top-right",
  "top-right",
  "top-right",
  "top-right",
  "top-right",
] as const;

const plotPoints = computed(() =>
  experimentRows.value
    .map((row, index) => {
      if (typeof row.u1 !== "number" || typeof row.u2 !== "number" || row.u2 === 0 || row.u1 === 0)
        return null;
      const x = row.n1 / row.n2;
      const y = row.u1 / row.u2;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      return {
        x,
        y,
        label: CIRCLE_NUMBERS[index] ?? String(row.id),
        anchor: ANCHORS[index],
        // ④ 与 ⑤ 的数据点几乎重合（n₁/n₂ 都是 2），把 ④ 的标号再向右让开一点
        dx: index === 3 ? 20 : 0,
      };
    })
    .filter((point): point is NonNullable<typeof point> => point != null),
);

const curves = computed(() => [
  {
    points: [
      { x: 0, y: 0 },
      { x: 16.8, y: 16.8 },
    ],
    color: "var(--c-accent)",
    width: 3.2,
    showAt: 2,
  },
]);

const labels = computed<PointLabel[]>(() => [
  {
    x: 16.8,
    y: 0,
    tex: "n_1 / n_2",
    anchor: "top-left",
    dy: -4,
  },
  {
    x: 0,
    y: 16.8,
    tex: "U_1 / U_2",
    anchor: "bottom-right",
    dx: 6,
  },
  {
    x: 8,
    y: 11.5,
    tex: String.raw`\text{合理猜测：}\dfrac{U_1}{U_2} = \dfrac{n_1}{n_2}`,
    color: "var(--c-accent)",
    anchor: "top-left",
    showAt: 2,
  },
  ...plotPoints.value.map((point) => ({
    x: point.x,
    y: point.y,
    text: point.label,
    color: "var(--c-physics)",
    dot: 5.5,
    dotColor: "var(--c-physics)",
    anchor: point.anchor,
    dx: point.dx,
    showAt: 1,
  })),
]);
</script>

<template>
  <CoordAxes
    :x-range="[0, 17]"
    :y-range="[0, 17]"
    :ticks="{ x: [2, 4, 6, 8, 10, 12, 14, 16], y: [2, 4, 6, 8, 10, 12, 14, 16], grid: true }"
    :curves="curves"
    :labels="labels"
    :view="{ width: 520, height: 340 }"
    :step="step"
  />
</template>
