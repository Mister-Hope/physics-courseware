<script setup lang="ts">
import { computed } from "vue";

import { experimentRows } from "./experimentData";

const { step = 0 } = defineProps<{ step?: number }>();

const CIRCLE_NUMBERS = ["①", "②", "③", "④", "⑤", "⑥"];
const ANCHORS = [
  "bottom-right",
  "bottom-left",
  "top-left",
  "bottom-right",
  "top-right",
  "top-left",
] as const;

const plotPoints = computed(() =>
  experimentRows.value
    .map((row, index) => {
      if (typeof row.u1 !== "number" || typeof row.u2 !== "number" || row.u2 === 0 || row.u1 === 0)
        return null;
      const x = row.n2 / row.n1;
      const y = row.u2 / row.u1;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      return { x, y, label: CIRCLE_NUMBERS[index] ?? String(row.id), anchor: ANCHORS[index] };
    })
    .filter((point): point is NonNullable<typeof point> => point != null),
);

const curves = computed(() => [
  {
    points: [
      { x: 0, y: 0 },
      { x: 2.15, y: 2.15 },
    ],
    color: "var(--c-accent)",
    width: 3.2,
  },
]);

const labels = computed(() => [
  {
    x: 2.15,
    y: 0,
    tex: "n_2 / n_1",
    anchor: "top-left",
    dy: -4,
  },
  {
    x: 0,
    y: 2.15,
    tex: "U_2 / U_1",
    anchor: "bottom-right",
    dx: 6,
  },
  {
    x: 1.05,
    y: 1.5,
    tex: String.raw`\text{理想：}\dfrac{U_2}{U_1} = \dfrac{n_2}{n_1}`,
    color: "var(--c-accent)",
    anchor: "top-left",
  },
  ...plotPoints.value.map((point) => ({
    x: point.x,
    y: point.y,
    text: point.label,
    color: "var(--c-physics)",
    dot: 5.5,
    dotColor: "var(--c-physics)",
    anchor: point.anchor,
    showAt: 1,
  })),
]);
</script>

<template>
  <CoordAxes
    :x-range="[0, 2.2]"
    :y-range="[0, 2.2]"
    :ticks="{ x: [0.5, 1, 1.5, 2], y: [0.5, 1, 1.5, 2], grid: true }"
    :curves="curves"
    :labels="labels"
    :view="{ width: 520, height: 340 }"
    :step="step"
  />
</template>
