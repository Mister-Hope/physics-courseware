<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 3.2 波的描述 · 波长 / 周期两页动画： kind="lambda"：绳波 y=sin π(x − t) 向右传播，x=0.5 m 与 2.5 m 处两质点始终同高、同向；
 * kind="period"：固定质点 P 的 y-t 振动图像，亮点沿正弦曲线移动，相邻两峰间隔为一个周期 T。 坐标范围、刻度与旧版一致；t 以 4 s 为循环（λ=2 m，T=2 s，v=1
 * m/s）。
 */
const { kind = "lambda" } = defineProps<{ kind?: "lambda" | "period" }>();

const root = ref<HTMLElement | null>(null);
const elapsed = ref(0);
let raf = 0;
let last = 0;

const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (root.value && root.value.getClientRects().length > 0)
    elapsed.value = (elapsed.value + dt) % 4;
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const xAxis = computed(() =>
  kind === "lambda" ? { quantity: "x", unit: "m" } : { quantity: "t", unit: "s" },
);
const gradientId = computed(() => (kind === "lambda" ? "w32-measure-x" : "w32-measure-t"));
const waveMeasure = (u: number): number =>
  kind === "lambda" ? Math.sin(Math.PI * (u - elapsed.value)) : Math.sin(Math.PI * u);
const curves = computed(() => [
  { formula: waveMeasure, samples: 300, color: "var(--c-accent)", width: 9, opacity: 0.08 },
  { formula: waveMeasure, samples: 300, color: "var(--c-accent)", width: 5, opacity: 0.14 },
  { formula: waveMeasure, samples: 300, color: `url(#${gradientId.value})`, width: 3.2 },
]);
const labels = computed(() => {
  if (kind === "lambda") {
    const y1 = Math.sin(Math.PI * (0.5 - elapsed.value));
    const y2 = Math.sin(Math.PI * (2.5 - elapsed.value));
    return [
      { x: 0.5, y: y1, dot: 4.5, color: "var(--c-accent)" },
      { x: 2.5, y: y2, dot: 4.5, color: "var(--c-accent)" },
    ];
  }
  return [
    { x: 0.5, y: 1, dot: 4, color: "var(--c-accent)" },
    { x: 2.5, y: 1, dot: 4, color: "var(--c-accent)" },
    {
      x: elapsed.value,
      y: Math.sin(Math.PI * elapsed.value),
      dot: 5,
      color: "var(--c-accent-2)",
    },
  ];
});
const mark = computed(() => (kind === "lambda" ? "λ" : "T"));
</script>

<template>
  <div ref="root" class="wm-figure">
    <CoordAxes
      :x-range="[0, 4.4]"
      :y-range="[-1.6, 1.35]"
      :x-axis="xAxis"
      :y-axis="{ quantity: 'y', unit: 'cm' }"
      :curves="curves"
      :labels="labels"
      :ticks="{ x: [1, 2, 3, 4], y: [-1, 1] }"
      :view="{ width: 640, height: 350 }"
      :font-scale="1.35"
    >
      <template #overlay="{ x, y, px2user }">
        <defs>
          <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffe8a3" />
            <stop offset="0.5" stop-color="#e2a846" />
            <stop offset="1" stop-color="#b07a1e" />
          </linearGradient>
        </defs>
        <g stroke="var(--c-accent)" stroke-width="1.5" opacity="0.85">
          <line :x1="x(0.5)" :y1="y(-1.12)" :x2="x(2.5)" :y2="y(-1.12)" />
          <line
            :x1="x(0.5)"
            :y1="y(-1.12) - 5 * px2user"
            :x2="x(0.5)"
            :y2="y(-1.12) + 5 * px2user"
          />
          <line
            :x1="x(2.5)"
            :y1="y(-1.12) - 5 * px2user"
            :x2="x(2.5)"
            :y2="y(-1.12) + 5 * px2user"
          />
        </g>
        <text
          :x="x(1.5)"
          :y="y(-1.46)"
          text-anchor="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="24"
          fill="var(--c-accent)"
          >{{ mark }}</text
        >
      </template>
    </CoordAxes>
  </div>
</template>
